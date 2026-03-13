import { NextFunction, Request, Response } from "express";
import {
  AssignmentNotFoundException,
  ClassNotFoundException,
  InvalidRequestBodyException,
  StudentAlreadyEnrolledException,
  StudentNotFoundException,
} from "./exceptions";

type ErrorHandler = (error: Error, req: Request, res: Response, next: NextFunction) => Response;

function errorHandler(error: Error, req: Request, res: Response, next: NextFunction) {
  if (error instanceof InvalidRequestBodyException) {
    return res.status(400).json({
      error: "ValidationError",
      data: undefined,
      success: false,
      message: error.message,
    });
  }
  if (error instanceof StudentNotFoundException) {
    return res.status(404).json({
      error: "StudentNotFound",
      data: undefined,
      success: false,
      message: error.message,
    });
  }
  if (error instanceof AssignmentNotFoundException) {
    return res.status(404).json({
      error: "AssignmentNotFound",
      data: undefined,
      success: false,
      message: error.message,
    });
  }
  if (error instanceof StudentAlreadyEnrolledException) {
    return res.status(400).json({
      error: "StudentAlreadyEnrolled",
      data: undefined,
      success: false,
      message: error.message,
    });
  }
  if (error instanceof ClassNotFoundException) {
    return res.status(404).json({
      error: "ClassNotFound",
      data: undefined,
      success: false,
      message: error.message,
    });
  }

  return res.status(500).json({ error: "ServerError", data: undefined, success: false });
}

export { errorHandler, ErrorHandler };
