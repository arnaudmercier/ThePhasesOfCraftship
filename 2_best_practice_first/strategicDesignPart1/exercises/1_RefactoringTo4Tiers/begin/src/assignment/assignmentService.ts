import { prisma } from "../database";
import { AssignmentNotFoundException } from "../error/exceptions";

export class AssignmentService {
  async createAssignment(classId: string, title: string) {
    return await prisma.assignment.create({
      data: {
        classId,
        title,
      },
    });
  }
  async getAssignmentById(id: string) {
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
    return assignment;
  }
}
