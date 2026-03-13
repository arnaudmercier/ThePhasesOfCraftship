import express from "express";
import { parseForResponse } from "../index";
import { isMissingKeys, isUUID } from "../validation";
import catchAsync from "../error/catchAsync";
import { ErrorHandler } from "../error/errorHandler";
import { InvalidRequestBodyException } from "../error/exceptions";
import { ClassService } from "./classService";

export class ClassController {
  private router: express.Router;

  constructor(private errorHandler: ErrorHandler, private classService: ClassService) {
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

    const assignments = await this.classService.getAssignmentsForClass(id);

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
    const cls = await this.classService.createClasses(name);

    res.status(201).json({ error: undefined, data: parseForResponse(cls), success: true });
  };

  assignStudentToClass = async (req: express.Request, res: express.Response) => {
    if (isMissingKeys(req.body, ["studentId", "classId"])) {
      throw new InvalidRequestBodyException();
    }

    const { studentId, classId } = req.body;
    const classEnrollment = await this.classService.assignStudentToClass(studentId, classId);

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
