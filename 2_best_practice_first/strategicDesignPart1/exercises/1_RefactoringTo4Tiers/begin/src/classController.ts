import express from "express";
import { parseForResponse } from "./index";
import { prisma } from "./database";
import { isMissingKeys, isUUID } from "./validation";
import catchAsync from "./catchAsync";
import { ErrorHandler } from "./errorHandler";
import {
  ClassNotFoundException,
  InvalidRequestBodyException,
  StudentAlreadyEnrolledException,
  StudentNotFoundException,
} from "./exceptions";

export class ClassController {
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
    this.router.post("/classes", catchAsync(this.createClasses));
    this.router.post("/class-enrollments", catchAsync(this.assignStudentToClass));
    this.router.get("/classes/:id/assignments", catchAsync(this.getAssignmentsForClass));
  }

  getAssignmentsForClass = async (req: express.Request, res: express.Response) => {
    const { id } = req.params;
    if (!isUUID(id)) {
      throw new InvalidRequestBodyException();
    }

    // check if class exists
    const cls = await prisma.class.findUnique({
      where: {
        id,
      },
    });

    if (!cls) {
      throw new ClassNotFoundException();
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
  };

  createClasses = async (req: express.Request, res: express.Response) => {
    if (isMissingKeys(req.body, ["name"])) {
      throw new InvalidRequestBodyException();
    }

    const { name } = req.body;

    const cls = await prisma.class.create({
      data: {
        name,
      },
    });

    res.status(201).json({ error: undefined, data: parseForResponse(cls), success: true });
  };

  assignStudentToClass = async (req: express.Request, res: express.Response) => {
    if (isMissingKeys(req.body, ["studentId", "classId"])) {
      throw new InvalidRequestBodyException();
    }

    const { studentId, classId } = req.body;

    // check if student exists
    const student = await prisma.student.findUnique({
      where: {
        id: studentId,
      },
    });

    if (!student) {
      throw new StudentNotFoundException();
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
      throw new StudentAlreadyEnrolledException();
    }

    if (!cls) {
      throw new ClassNotFoundException();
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
  };

  public getRouter(): express.Router {
    return this.router;
  }
}
