import express from "express";
import { StudentController } from "./student/studentController";
import { ClassController } from "./class/classController";
import { AssignmentController } from "./assignment/assignmentController";
import { errorHandler } from "./error/errorHandler";
import { StudentService } from "./student/studentService";
import { ClassService } from "./class/classService";
import { AssignmentService } from "./assignment/assignmentService";
import { ClassDao } from "./database/classDao";
import { StudentDao } from "./database/studentDao";
import { AssignmentDao } from "./database/assignmentDao";
import { prisma } from "./database/database";

const cors = require("cors");
const app = express();
app.use(express.json());
app.use(cors());

export function parseForResponse(data: unknown) {
  return JSON.parse(JSON.stringify(data));
}

const classDao = new ClassDao(prisma);
const assignmentDao = new AssignmentDao(prisma);
const studentDao = new StudentDao(prisma);
const classService = new ClassService(classDao, assignmentDao, studentDao);
const assignmentService = new AssignmentService(assignmentDao);
const studentService = new StudentService(studentDao, assignmentDao);

// Register routes from controllers
app.use("/", new StudentController(errorHandler, studentService).getRouter());
app.use("/", new ClassController(errorHandler, classService).getRouter());
app.use("/", new AssignmentController(errorHandler, assignmentService).getRouter());

const port = process.env.PORT || 3000;

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
