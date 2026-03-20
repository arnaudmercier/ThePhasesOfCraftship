import { PrismaClient } from "@prisma/client";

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
    return await this.prisma.class.findUnique({
      where: {
        id: id,
      },
    });
  }

  async isStudentEnrolledInClass(studentId: string, classId: string) {
    const classEnrollment = await this.prisma.classEnrollment.findFirst({
      where: {
        studentId,
        classId,
      },
    });
    return classEnrollment !== null;
  }

  async enrollStudentInClass(studentId: string, classId: string) {
    return await this.prisma.classEnrollment.create({
      data: {
        studentId,
        classId,
      },
    });
  }
}
