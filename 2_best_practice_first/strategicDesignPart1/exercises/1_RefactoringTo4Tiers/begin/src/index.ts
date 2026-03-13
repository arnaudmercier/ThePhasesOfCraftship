import express from "express";
import { StudentController } from "./studentController";
import { ClassController } from "./classController";
import { AssignmentController } from "./assignmentController";

const cors = require("cors");
const app = express();
app.use(express.json());
app.use(cors());

export function parseForResponse(data: unknown) {
  return JSON.parse(JSON.stringify(data));
}

const studentController = new StudentController();
const classController = new ClassController();
const assignmentController = new AssignmentController();

// API Endpoints
app.post("/students", studentController.createStudent);
app.post("/student-assignments", studentController.assignStudentToCAssignment);
app.post( "/student-assignments/submit", studentController.submitStudentAssignment);
app.post( "/student-assignments/grade",  studentController.gradeStudentAssignment);
app.get("/students", studentController.getAllStudents);
app.get("/students/:id", studentController.getStudentById);
app.get(  "/student/:id/assignments", studentController.getStudentSubmittedAssignments);
app.get("/student/:id/grades", studentController.getStudentGrades);

app.post("/classes", classController.createClasses);
app.post("/class-enrollments", classController.assignStudentToClass);
app.get("/classes/:id/assignments", classController.getAssignmentsForClass);

app.post("/assignments", assignmentController.createAssignment);
app.get("/assignments/:id", assignmentController.getAssignmentById);

const port = process.env.PORT || 3000;

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
