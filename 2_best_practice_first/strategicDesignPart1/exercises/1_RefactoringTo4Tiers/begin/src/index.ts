import express, { Request, Response } from "express";
import { prisma } from "./database";
import { Errors } from "./errors";
import { StudentController } from "./studentController";
import { ClassController } from "./classController";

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
const classController = new ClassController();

// API Endpoints
app.post("/students", studentController.createStudent);
app.post("/student-assignments", studentController.assignStudentToCAssignment);
app.post("/student-assignments/submit", studentController.submitStudentAssignment);
app.post("/student-assignments/grade", studentController.gradeStudentAssignment);
app.get("/students", studentController.getAllStudents);
app.get("/students/:id", studentController.getStudentById);
app.get("/student/:id/assignments", studentController.getStudentSubmittedAssignments);
app.get("/student/:id/grades", studentController.getStudentGrades);

app.post("/classes", classController.createClasses);
app.post("/class-enrollments", classController.assignStudentToClass);
app.get("/classes/:id/assignments", classController.getAssignmentsForClass);

app.post("/assignments", createAssignment);
app.get("/assignments/:id", getAssignmentById);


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



const port = process.env.PORT || 3000;

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
