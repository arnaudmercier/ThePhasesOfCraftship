import express from "express";
import { prisma } from "./database";
import { parseForResponse } from "./index";
import { Errors } from "./errors";
import { isMissingKeys, isUUID } from "./validation";

export class StudentController {
  private router: express.Router;

  constructor() {
    this.router = express.Router();
    this.setupRoutes();
  }

  private setupRoutes() {
    this.router.post("/students", this.createStudent);
    this.router.post("/student-assignments", this.assignStudentToCAssignment);
    this.router.post("/student-assignments/submit", this.submitStudentAssignment);
    this.router.post("/student-assignments/grade", this.gradeStudentAssignment);
    this.router.get("/students", this.getAllStudents);
    this.router.get("/students/:id", this.getStudentById);
    this.router.get("/student/:id/assignments", this.getStudentSubmittedAssignments);
    this.router.get("/student/:id/grades", this.getStudentGrades);
  }

  createStudent = async (req: express.Request, res: express.Response) => {
    try {
      if (isMissingKeys(req.body, ["name"])) {
        return res.status(400).json({
          error: Errors.ValidationError,
          data: undefined,
          success: false,
        });
      }

      const { name } = req.body;

      const student = await prisma.student.create({
        data: {
          name,
        },
      });

      res.status(201).json({
        error: undefined,
        data: parseForResponse(student),
        success: true,
      });
    } catch (error) {
      res.status(500).json({ error: Errors.ServerError, data: undefined, success: false });
    }
  };

  getAllStudents = async (req: express.Request, res: express.Response) => {
    try {
      const students = await prisma.student.findMany({
        include: {
          classes: true,
          assignments: true,
          reportCards: true,
        },
        orderBy: {
          name: "asc",
        },
      });
      res.status(200).json({
        error: undefined,
        data: parseForResponse(students),
        success: true,
      });
    } catch (error) {
      res.status(500).json({ error: Errors.ServerError, data: undefined, success: false });
    }
  };

  getStudentById = async (req: express.Request, res: express.Response) => {
    try {
      const { id } = req.params;
      if (!isUUID(id)) {
        return res.status(400).json({
          error: Errors.ValidationError,
          data: undefined,
          success: false,
        });
      }
      const student = await prisma.student.findUnique({
        where: {
          id,
        },
        include: {
          classes: true,
          assignments: true,
          reportCards: true,
        },
      });

      if (!student) {
        return res.status(404).json({
          error: Errors.StudentNotFound,
          data: undefined,
          success: false,
        });
      }

      res.status(200).json({
        error: undefined,
        data: parseForResponse(student),
        success: true,
      });
    } catch (error) {
      res.status(500).json({ error: Errors.ServerError, data: undefined, success: false });
    }
  };

  assignStudentToCAssignment = async (req: express.Request, res: express.Response) => {
    try {
      if (isMissingKeys(req.body, ["studentId", "assignmentId"])) {
        return res.status(400).json({
          error: Errors.ValidationError,
          data: undefined,
          success: false,
        });
      }

      const { studentId, assignmentId, grade } = req.body;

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

      // check if assignment exists
      const assignment = await prisma.assignment.findUnique({
        where: {
          id: assignmentId,
        },
      });

      if (!assignment) {
        return res.status(404).json({
          error: Errors.AssignmentNotFound,
          data: undefined,
          success: false,
        });
      }

      const studentAssignment = await prisma.studentAssignment.create({
        data: {
          studentId,
          assignmentId,
        },
      });

      res.status(201).json({
        error: undefined,
        data: parseForResponse(studentAssignment),
        success: true,
      });
    } catch (error) {
      res.status(500).json({ error: Errors.ServerError, data: undefined, success: false });
    }
  };

  submitStudentAssignment = async (req: express.Request, res: express.Response) => {
    try {
      if (isMissingKeys(req.body, ["id"])) {
        return res.status(400).json({
          error: Errors.ValidationError,
          data: undefined,
          success: false,
        });
      }

      const { id } = req.body;

      // check if student assignment exists
      const studentAssignment = await prisma.studentAssignment.findUnique({
        where: {
          id,
        },
      });

      if (!studentAssignment) {
        return res.status(404).json({
          error: Errors.AssignmentNotFound,
          data: undefined,
          success: false,
        });
      }

      const studentAssignmentUpdated = await prisma.studentAssignment.update({
        where: {
          id,
        },
        data: {
          status: "submitted",
        },
      });

      res.status(200).json({
        error: undefined,
        data: parseForResponse(studentAssignmentUpdated),
        success: true,
      });
    } catch (error) {
      res.status(500).json({ error: Errors.ServerError, data: undefined, success: false });
    }
  };

  // POST student assignment graded
  gradeStudentAssignment = async (req: express.Request, res: express.Response) => {
    try {
      if (isMissingKeys(req.body, ["id", "grade"])) {
        return res.status(400).json({
          error: Errors.ValidationError,
          data: undefined,
          success: false,
        });
      }

      const { id, grade } = req.body;

      // validate grade
      if (!["A", "B", "C", "D"].includes(grade)) {
        return res.status(400).json({
          error: Errors.ValidationError,
          data: undefined,
          success: false,
        });
      }

      // check if student assignment exists
      const studentAssignment = await prisma.studentAssignment.findUnique({
        where: {
          id,
        },
      });

      if (!studentAssignment) {
        return res.status(404).json({
          error: Errors.AssignmentNotFound,
          data: undefined,
          success: false,
        });
      }

      const studentAssignmentUpdated = await prisma.studentAssignment.update({
        where: {
          id,
        },
        data: {
          grade,
        },
      });

      res.status(200).json({
        error: undefined,
        data: parseForResponse(studentAssignmentUpdated),
        success: true,
      });
    } catch (error) {
      res.status(500).json({ error: Errors.ServerError, data: undefined, success: false });
    }
  };

  // GET all student submitted assignments
  getStudentSubmittedAssignments = async (req: express.Request, res: express.Response) => {
    try {
      const { id } = req.params;
      if (!isUUID(id)) {
        return res.status(400).json({
          error: Errors.ValidationError,
          data: undefined,
          success: false,
        });
      }

      // check if student exists
      const student = await prisma.student.findUnique({
        where: {
          id,
        },
      });

      if (!student) {
        return res.status(404).json({
          error: Errors.StudentNotFound,
          data: undefined,
          success: false,
        });
      }

      const studentAssignments = await prisma.studentAssignment.findMany({
        where: {
          studentId: id,
          status: "submitted",
        },
        include: {
          assignment: true,
        },
      });

      res.status(200).json({
        error: undefined,
        data: parseForResponse(studentAssignments),
        success: true,
      });
    } catch (error) {
      res.status(500).json({ error: Errors.ServerError, data: undefined, success: false });
    }
  };

  // GET all student grades
  getStudentGrades = async (req: express.Request, res: express.Response) => {
    try {
      const { id } = req.params;
      if (!isUUID(id)) {
        return res.status(400).json({
          error: Errors.ValidationError,
          data: undefined,
          success: false,
        });
      }

      // check if student exists
      const student = await prisma.student.findUnique({
        where: {
          id,
        },
      });

      if (!student) {
        return res.status(404).json({
          error: Errors.StudentNotFound,
          data: undefined,
          success: false,
        });
      }

      const studentAssignments = await prisma.studentAssignment.findMany({
        where: {
          studentId: id,
          status: "submitted",
          grade: {
            not: null,
          },
        },
        include: {
          assignment: true,
        },
      });

      res.status(200).json({
        error: undefined,
        data: parseForResponse(studentAssignments),
        success: true,
      });
    } catch (error) {
      res.status(500).json({ error: Errors.ServerError, data: undefined, success: false });
    }
  };

  public getRouter(): express.Router {
    return this.router;
  }
}
