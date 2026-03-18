import { PrismaClient } from "@prisma/client";
import { prisma } from "../database";

export class ClassDao {
  constructor(private prisma: PrismaClient) {}

  async save(name: string) {
    return await this.prisma.class.create({
      data: {
        name,
      },
    });
  }

  async findById(id: string) {
    return await prisma.class.findUnique({
      where: {
        id,
      },
    });
  }

  async isStudentEnrolledInClass(studentId: string, classId: string) {
    const classEnrollment = await prisma.classEnrollment.findFirst({
      where: {
        studentId,
        classId,
      },
    });
    return classEnrollment !== null;
  }

  async enrollStudentInClass(studentId: string, classId: string) {
    return await prisma.classEnrollment.create({
      data: {
        studentId,
        classId,
      },
    });
  }
}
