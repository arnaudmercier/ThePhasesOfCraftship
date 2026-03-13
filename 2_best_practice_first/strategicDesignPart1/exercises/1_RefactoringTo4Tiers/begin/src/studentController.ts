import express from "express";
import { prisma } from "./database";
import { parseForResponse } from "./index";
import { isMissingKeys, isUUID } from "./validation";
import { ErrorHandler } from "./errorHandler";
import catchAsync from "./catchAsync";
import {
  AssignmentNotFoundException,
  InvalidRequestBodyException,
  StudentNotFoundException,
} from "./exceptions";

export class StudentController {
  private router: express.Router;

  constructor(private errorHandler: ErrorHandler) {
    this.router = express.Router();
    this.setupRoutes();
    this.setupErrorHandler();
  }

  private setupErrorHandler() {
    this.router.use(this.errorHandler);
  }

  private setupRoutes() {
    this.router.post("/students", catchAsync(this.createStudent));
    this.router.post("/student-assignments", catchAsync(this.assignStudentToCAssignment));
    this.router.post("/student-assignments/submit", catchAsync(this.submitStudentAssignment));
    this.router.post("/student-assignments/grade", catchAsync(this.gradeStudentAssignment));
    this.router.get("/students", catchAsync(this.getAllStudents));
    this.router.get("/students/:id", catchAsync(this.getStudentById));
    this.router.get("/student/:id/assignments", catchAsync(this.getStudentSubmittedAssignments));
    this.router.get("/student/:id/grades", catchAsync(this.getStudentGrades));
  }

  createStudent = async (req: express.Request, res: express.Response) => {
    if (isMissingKeys(req.body, ["name"])) {
      throw new InvalidRequestBodyException();
    }

    const { name } = req.body;

    const student = await prisma.student.create({
      data: { name },
    });

    res.status(201).json({
      error: undefined,
      data: parseForResponse(student),
      success: true,
    });
  };

  getAllStudents = async (req: express.Request, res: express.Response) => {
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
  };

  getStudentById = async (req: express.Request, res: express.Response) => {
    const { id } = req.params;
    if (!isUUID(id)) {
      throw new InvalidRequestBodyException();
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
      throw new StudentNotFoundException();
    }

    res.status(200).json({
      error: undefined,
      data: parseForResponse(student),
      success: true,
    });
  };

  assignStudentToCAssignment = async (req: express.Request, res: express.Response) => {
    if (isMissingKeys(req.body, ["studentId", "assignmentId"])) {
      throw new InvalidRequestBodyException();
    }

    const { studentId, assignmentId, grade } = req.body;

    // check if student exists
    const student = await prisma.student.findUnique({
      where: {
        id: studentId,
      },
    });

    if (!student) {
      throw new StudentNotFoundException();
    }

    // check if assignment exists
    const assignment = await prisma.assignment.findUnique({
      where: {
        id: assignmentId,
      },
    });

    if (!assignment) {
      throw new AssignmentNotFoundException();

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
  };

  submitStudentAssignment = async (req: express.Request, res: express.Response) => {
    if (isMissingKeys(req.body, ["id"])) {
      throw new InvalidRequestBodyException();
    }

    const { id } = req.body;

    // check if student assignment exists
    const studentAssignment = await prisma.studentAssignment.findUnique({
      where: {
        id,
      },
    });

    if (!studentAssignment) {
      throw new AssignmentNotFoundException();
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
  };

  gradeStudentAssignment = async (req: express.Request, res: express.Response) => {
    if (isMissingKeys(req.body, ["id", "grade"])) {
      throw new InvalidRequestBodyException();
    }

    const { id, grade } = req.body;

    // validate grade
    if (!["A", "B", "C", "D"].includes(grade)) {
      throw new InvalidRequestBodyException();
    }

    // check if student assignment exists
    const studentAssignment = await prisma.studentAssignment.findUnique({
      where: {
        id,
      },
    });

    if (!studentAssignment) {
      throw new StudentNotFoundException();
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
  };

  // GET all student submitted assignments
  getStudentSubmittedAssignments = async (req: express.Request, res: express.Response) => {
    const { id } = req.params;
    if (!isUUID(id)) {
      throw new InvalidRequestBodyException();
    }

    // check if student exists
    const student = await prisma.student.findUnique({
      where: {
        id,
      },
    });

    if (!student) {
      throw new StudentNotFoundException();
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
  };

  getStudentGrades = async (req: express.Request, res: express.Response) => {
    const { id } = req.params;
    if (!isUUID(id)) {
      throw new InvalidRequestBodyException();
    }

    // check if student exists
    const student = await prisma.student.findUnique({
      where: {
        id,
      },
    });

    if (!student) {
      throw new StudentNotFoundException();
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
  };

  public getRouter(): express.Router {
    return this.router;
  }
}
