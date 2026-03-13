import express, { Request, Response } from "express";
import { prisma } from "./database";
import { Errors } from "./errors";
import { StudentController } from "./studentController";

const cors = require("cors");
const app = express();
app.use(express.json());
app.use(cors());

export function isMissingKeys(data: any, keysToCheckFor: string[]) {
  for (let key of keysToCheckFor) {
    if (data[key] === undefined) return true;
  }
  return false;
}

export function parseForResponse(data: unknown) {
  return JSON.parse(JSON.stringify(data));
}

export function isUUID(id: string) {
  return /^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/.test(
    id
  );
}

const studentController = new StudentController();

// API Endpoints
app.post("/students", studentController.createStudent);
app.post("/classes", createClasses);
app.post("/class-enrollments", assignStudentToClass);
app.post("/assignments", createAssignment);
app.post("/student-assignments", studentController.assignStudentToCAssignment);
app.post("/student-assignments/submit", studentController.submitStudentAssignment);
app.post("/student-assignments/grade", studentController.gradeStudentAssignment);
app.get("/students", studentController.getAllStudents);
app.get("/students/:id", studentController.getStudentById);
app.get("/assignments/:id", getAssignmentById);
app.get("/classes/:id/assignments", getAssignmentsForClass);
app.get("/student/:id/assignments", studentController.getStudentSubmittedAssignments);
app.get("/student/:id/grades", studentController.getStudentGrades);

// POST class created
async function createClasses(req: Request, res: Response) {
  try {
    if (isMissingKeys(req.body, ["name"])) {
      return res.status(400).json({
        error: Errors.ValidationError,
        data: undefined,
        success: false,
      });
    }

    const { name } = req.body;

    const cls = await prisma.class.create({
      data: {
        name,
      },
    });

    res
      .status(201)
      .json({ error: undefined, data: parseForResponse(cls), success: true });
  } catch (error) {
    res
      .status(500)
      .json({ error: Errors.ServerError, data: undefined, success: false });
  }
}

// POST student assigned to class
async function assignStudentToClass(req: Request, res: Response) {
  try {
    if (isMissingKeys(req.body, ["studentId", "classId"])) {
      return res.status(400).json({
        error: Errors.ValidationError,
        data: undefined,
        success: false,
      });
    }

    const { studentId, classId } = req.body;

    // check if student exists
    const student = await prisma.student.findUnique({
      where: {
        id: studentId,
      },
    });

    if (!student) {
      return res.status(404).json({
        error: Errors.StudentNotFound,
        data: undefined,
        success: false,
      });
    }

    // check if class exists
    const cls = await prisma.class.findUnique({
      where: {
        id: classId,
      },
    });

    // check if student is already enrolled in class
    const duplicatedClassEnrollment = await prisma.classEnrollment.findFirst({
      where: {
        studentId,
        classId,
      },
    });

    if (duplicatedClassEnrollment) {
      return res.status(400).json({
        error: Errors.StudentAlreadyEnrolled,
        data: undefined,
        success: false,
      });
    }

    if (!cls) {
      return res
        .status(404)
        .json({ error: Errors.ClassNotFound, data: undefined, success: false });
    }

    const classEnrollment = await prisma.classEnrollment.create({
      data: {
        studentId,
        classId,
      },
    });

    res.status(201).json({
      error: undefined,
      data: parseForResponse(classEnrollment),
      success: true,
    });
  } catch (error) {
    res
      .status(500)
      .json({ error: Errors.ServerError, data: undefined, success: false });
  }
}

// POST assignment created
async function createAssignment(req: Request, res: Response) {
  try {
    if (isMissingKeys(req.body, ["classId", "title"])) {
      return res.status(400).json({
        error: Errors.ValidationError,
        data: undefined,
        success: false,
      });
    }

    const { classId, title } = req.body;

    const assignment = await prisma.assignment.create({
      data: {
        classId,
        title,
      },
    });

    res.status(201).json({
      error: undefined,
      data: parseForResponse(assignment),
      success: true,
    });
  } catch (error) {
    res
      .status(500)
      .json({ error: Errors.ServerError, data: undefined, success: false });
  }
}

// GET assignment by id
async function getAssignmentById(req: Request, res: Response) {
  try {
    const { id } = req.params;
    if (!isUUID(id)) {
      return res.status(400).json({
        error: Errors.ValidationError,
        data: undefined,
        success: false,
      });
    }
    const assignment = await prisma.assignment.findUnique({
      include: {
        class: true,
        studentTasks: true,
      },
      where: {
        id,
      },
    });

    if (!assignment) {
      return res.status(404).json({
        error: Errors.AssignmentNotFound,
        data: undefined,
        success: false,
      });
    }

    res.status(200).json({
      error: undefined,
      data: parseForResponse(assignment),
      success: true,
    });
  } catch (error) {
    res
      .status(500)
      .json({ error: Errors.ServerError, data: undefined, success: false });
  }
}

// GET all assignments for class
async function getAssignmentsForClass(req: Request, res: Response) {
  try {
    const { id } = req.params;
    if (!isUUID(id)) {
      return res.status(400).json({
        error: Errors.ValidationError,
        data: undefined,
        success: false,
      });
    }

    // check if class exists
    const cls = await prisma.class.findUnique({
      where: {
        id,
      },
    });

    if (!cls) {
      return res
        .status(404)
        .json({ error: Errors.ClassNotFound, data: undefined, success: false });
    }

    const assignments = await prisma.assignment.findMany({
      where: {
        classId: id,
      },
      include: {
        class: true,
        studentTasks: true,
      },
    });

    res.status(200).json({
      error: undefined,
      data: parseForResponse(assignments),
      success: true,
    });
  } catch (error) {
    res
      .status(500)
      .json({ error: Errors.ServerError, data: undefined, success: false });
  }
}

const port = process.env.PORT || 3000;

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
