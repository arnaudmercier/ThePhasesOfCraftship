import { AssignmentNotFoundException } from "../error/exceptions";
import { AssignmentDao } from "../database/assignmentDao";

export class AssignmentService {
  constructor(private assignmentDao: AssignmentDao) {}

  async createAssignment(classId: string, title: string) {
    return await this.assignmentDao.createAssignment(classId, title);
  }
  async getAssignmentById(id: string) {
    const assignment = await this.assignmentDao.findById(id);
    if (!assignment) {
      throw new AssignmentNotFoundException();
    }
    return assignment;
  }
}
