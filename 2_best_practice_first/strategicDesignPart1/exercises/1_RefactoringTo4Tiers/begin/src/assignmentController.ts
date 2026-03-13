import express from "express";
import { parseForResponse } from "./index";
import { prisma } from "./database";
import { isMissingKeys, isUUID } from "./validation";
import catchAsync from "./catchAsync";
import { ErrorHandler } from "./errorHandler";
import { AssignmentNotFoundException, InvalidRequestBodyException } from "./exceptions";

export class AssignmentController {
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
    this.router.post("/assignments", catchAsync(this.createAssignment));
    this.router.get("/assignments/:id", catchAsync(this.getAssignmentById));
  }

  createAssignment = async (req: express.Request, res: express.Response) => {
    if (isMissingKeys(req.body, ["classId", "title"])) {
      throw new InvalidRequestBodyException();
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
  };

  getAssignmentById = async (req: express.Request, res: express.Response) => {
    const { id } = req.params;
    if (!isUUID(id)) {
      throw new InvalidRequestBodyException();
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
      throw new AssignmentNotFoundException();
    }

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
