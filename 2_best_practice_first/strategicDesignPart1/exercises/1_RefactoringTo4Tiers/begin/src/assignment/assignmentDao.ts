import { PrismaClient } from "@prisma/client";
import { prisma } from "../database";

export class AssignmentDao {
  constructor(private prisma: PrismaClient) {}

  async findByClassId(classId: string) {
    return await prisma.assignment.findMany({
      where: {
        classId: classId,
      },
      include: {
        class: true,
        studentTasks: true,
      },
    });
  }
}
