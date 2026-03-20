import { AssignmentNotFoundException } from "../error/exceptions";
import { AssignmentDao } from "../database/assignmentDao";
import { AssignmentIdDto, CreateAssignmentDto } from "./assignmentDto";

export class AssignmentService {
  constructor(private assignmentDao: AssignmentDao) {}

  async createAssignment(createAssignmentDto: CreateAssignmentDto) {
    return await this.assignmentDao.createAssignment(createAssignmentDto);
  }

  async getAssignmentById(dto: AssignmentIdDto) {
    const assignment = await this.assignmentDao.findById(dto.id);
    if (!assignment) {
      throw new AssignmentNotFoundException();
    }
    return assignment;
  }
}
