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

// Register routes from controllers
app.use("/", new StudentController().getRouter());
app.use("/", new ClassController().getRouter());
app.use("/", new AssignmentController().getRouter());

const port = process.env.PORT || 3000;

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
