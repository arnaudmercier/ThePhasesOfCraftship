import { PrismaClient } from "@prisma/client";
import { prisma } from "../database";

export class StudentDao {
  constructor(private prisma: PrismaClient) {}

  async findById(id: string) {
    return await prisma.student.findUnique({
      where: {
        id: id,
      },
    });
  }
}
