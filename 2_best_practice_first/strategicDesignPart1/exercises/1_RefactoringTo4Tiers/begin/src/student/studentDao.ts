import { PrismaClient } from "@prisma/client";

export class StudentDao {
  constructor(private prisma: PrismaClient) {}

  async findById(id: string) {
    return await this.prisma.student.findUnique({
      where: {
        id: id,
      },
    });
  }
}
