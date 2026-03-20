import express from "express";
import catchAsync from "../error/catchAsync";
import { ErrorHandler } from "../error/errorHandler";
import { ClassService } from "./classService";
import ClassIdDto, { AssignStudentToClassDto, CreateClassDto } from "./classDto";
import { parseForResponse } from "../utils/response";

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
    const dto = ClassIdDto.create(req.params);
    const assignments = await this.classService.getAssignmentsForClass(dto);

    res.status(200).json({
      error: undefined,
      data: parseForResponse(assignments),
      success: true,
    });
  };

  createClasses = async (req: express.Request, res: express.Response) => {
    const dto = CreateClassDto.create(req.body);
    const cls = await this.classService.createClasses(dto);

    res.status(201).json({ error: undefined, data: parseForResponse(cls), success: true });
  };

  assignStudentToClass = async (req: express.Request, res: express.Response) => {
    const dto = AssignStudentToClassDto.create(req.body);
    const classEnrollment = await this.classService.assignStudentToClass(dto);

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
