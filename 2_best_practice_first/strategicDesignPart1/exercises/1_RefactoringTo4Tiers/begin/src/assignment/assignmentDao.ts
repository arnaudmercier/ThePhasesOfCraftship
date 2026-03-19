import { PrismaClient } from "@prisma/client";

export class AssignmentDao {
  constructor(private prisma: PrismaClient) {}

  async exists(id: string) {
    return await this.prisma.assignment.findUnique({
      where: {
        id,
      },
    });
  }

  async findById(id: string) {
    return await this.prisma.assignment.findUnique({
      include: {
        class: true,
        studentTasks: true,
      },
      where: {
        id,
      },
    });
  }

  async findByClassId(classId: string) {
    return await this.prisma.assignment.findMany({
      where: {
        classId: classId,
      },
      include: {
        class: true,
        studentTasks: true,
      },
    });
  }
  async createAssignment(classId: string, title: string) {
    return await this.prisma.assignment.create({
      data: {
        classId,
        title,
      },
    });
  }
}
