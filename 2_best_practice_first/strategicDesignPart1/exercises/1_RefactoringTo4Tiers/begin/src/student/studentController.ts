import express from "express";
import { parseForResponse } from "../index";
import { isMissingKeys, isUUID } from "../validation";
import { ErrorHandler } from "../error/errorHandler";
import catchAsync from "../error/catchAsync";
import { InvalidRequestBodyException } from "../error/exceptions";
import { StudentService } from "./studentService";
import { AssignStudentToAssignmentDto, CreateStudentDto, GradeStudentAssignmentDto, StudentAssignmentIdDto, StudentIdDto } from "./studentDto";

export class StudentController {
  private router: express.Router;

  constructor(private errorHandler: ErrorHandler, private studentService: StudentService) {
    this.router = express.Router();
    this.setupRoutes();
    this.setupErrorHandler();
  }

  private setupErrorHandler() {
    this.router.use(this.errorHandler);
  }

  private setupRoutes() {
    this.router.post("/students", catchAsync(this.createStudent));
    this.router.post("/student-assignments", catchAsync(this.assignStudentToAssignment));
    this.router.post("/student-assignments/submit", catchAsync(this.submitStudentAssignment));
    this.router.post("/student-assignments/grade", catchAsync(this.gradeStudentAssignment));
    this.router.get("/students", catchAsync(this.getAllStudents));
    this.router.get("/students/:id", catchAsync(this.getStudentById));
    this.router.get("/student/:id/assignments", catchAsync(this.getStudentSubmittedAssignments));
    this.router.get("/student/:id/grades", catchAsync(this.getStudentGrades));
  }

  createStudent = async (req: express.Request, res: express.Response) => {
    const dto = CreateStudentDto.create(req.body);
    const student = await this.studentService.createStudent(dto);

    res.status(201).json({
      error: undefined,
      data: parseForResponse(student),
      success: true,
    });
  };

  getAllStudents = async (req: express.Request, res: express.Response) => {
    const students = await this.studentService.getAllStudents();
    res.status(200).json({
      error: undefined,
      data: parseForResponse(students),
      success: true,
    });
  };

  getStudentById = async (req: express.Request, res: express.Response) => {
    const dto = StudentIdDto.create(req.body);
    const student = await this.studentService.getStudentById(dto);
    res.status(200).json({
      error: undefined,
      data: parseForResponse(student),
      success: true,
    });
  };

  assignStudentToAssignment = async (req: express.Request, res: express.Response) => {
    const dto = AssignStudentToAssignmentDto.create(req.body);
    const studentAssignment = await this.studentService.assignStudentToAssignment(dto);

    res.status(201).json({
      error: undefined,
      data: parseForResponse(studentAssignment),
      success: true,
    });
  };

  submitStudentAssignment = async (req: express.Request, res: express.Response) => {
    const dto = StudentAssignmentIdDto.create(req.body);
    const studentAssignmentUpdated = await this.studentService.submitStudentAssignment(dto);

    res.status(200).json({
      error: undefined,
      data: parseForResponse(studentAssignmentUpdated),
      success: true,
    });
  };

  gradeStudentAssignment = async (req: express.Request, res: express.Response) => {
    const dto = GradeStudentAssignmentDto.create(req.body);
    const studentAssignmentUpdated = await this.studentService.gradeStudentAssignment(dto);

    res.status(200).json({
      error: undefined,
      data: parseForResponse(studentAssignmentUpdated),
      success: true,
    });
  };

  getStudentSubmittedAssignments = async (req: express.Request, res: express.Response) => {
    const dto = StudentIdDto.create(req.body);
    const studentAssignments = await this.studentService.getStudentSubmittedAssignments(dto);

    res.status(200).json({
      error: undefined,
      data: parseForResponse(studentAssignments),
      success: true,
    });
  };

  getStudentGrades = async (req: express.Request, res: express.Response) => {
    const dto = StudentIdDto.create(req.body);
    const studentAssignments = await this.studentService.getStudentGrades(dto);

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
