import express from "express";
import catchAsync from "../error/catchAsync";
import { ErrorHandler } from "../error/errorHandler";
import { AssignmentService } from "./assignmentService";
import { AssignmentIdDto, CreateAssignmentDto } from "./assignmentDto";
import { parseForResponse } from "../utils/response";

export class AssignmentController {
  private router: express.Router;

  constructor(private errorHandler: ErrorHandler, private assignmentService: AssignmentService) {
    this.router = express.Router();
    this.setupRoutes();
    this.setupErrorHandler();
  }

  private setupErrorHandler() {
    this.router.use(this.errorHandler);
  }

  private setupRoutes() {
    this.router.post("/assignments", catchAsync(this.createAssignment));
    this.router.get("/assignments/:id", catchAsync(this.getAssignmentById));
  }

  createAssignment = async (req: express.Request, res: express.Response) => {
    const dto = CreateAssignmentDto.create(req.body);
    const assignment = this.assignmentService.createAssignment(dto);

    res.status(201).json({
      error: undefined,
      data: parseForResponse(assignment),
      success: true,
    });
  };

  getAssignmentById = async (req: express.Request, res: express.Response) => {
    const dto = AssignmentIdDto.create(req.params);
    const assignment = await this.assignmentService.getAssignmentById(dto);
    res.status(200).json({
      error: undefined,
      data: parseForResponse(assignment),
      success: true,
    });
  };

  public getRouter(): express.Router {
    return this.router;
  }
}
