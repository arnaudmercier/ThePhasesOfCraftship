import express from "express";
import { StudentController } from "./student/studentController";
import { ClassController } from "./class/classController";
import { AssignmentController } from "./assignment/assignmentController";
import { errorHandler } from "./error/errorHandler";
import { StudentService } from "./student/studentService";
import { ClassService } from "./class/classService";
import { AssignmentService } from "./assignment/assignmentService";
import { ClassDao } from "./class/classDao";
import { StudentDao } from "./student/studentDao";
import { AssignmentDao } from "./assignment/assignmentDao";
import { prisma } from "./database";

const cors = require("cors");
const app = express();
app.use(express.json());
app.use(cors());

export function parseForResponse(data: unknown) {
  return JSON.parse(JSON.stringify(data));
}

// Register routes from controllers
const classDao = new ClassDao(prisma);
const assignmentDao = new AssignmentDao(prisma);
const studentDao = new StudentDao(prisma);
app.use("/", new StudentController(errorHandler, new StudentService()).getRouter());
app.use("/", new ClassController(errorHandler, new ClassService(classDao, assignmentDao, studentDao)).getRouter());
app.use("/", new AssignmentController(errorHandler, new AssignmentService()).getRouter());

const port = process.env.PORT || 3000;

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
