import express from "express";
import { StudentController } from "./studentController";
import { ClassController } from "./classController";
import { AssignmentController } from "./assignmentController";
import { errorHandler } from "./errorHandler";
import { StudentService } from "./studentService";
import { ClassService } from "./classService";
import { AssignmentService } from "./assignmentService";

const cors = require("cors");
const app = express();
app.use(express.json());
app.use(cors());

export function parseForResponse(data: unknown) {
  return JSON.parse(JSON.stringify(data));
}

// Register routes from controllers
app.use("/", new StudentController(errorHandler, new StudentService()).getRouter());
app.use("/", new ClassController(errorHandler, new ClassService()).getRouter());
app.use("/", new AssignmentController(errorHandler, new AssignmentService()).getRouter());

const port = process.env.PORT || 3000;

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
