import { PrismaClient } from "@prisma/client";
import ClassIdDto, { AssignStudentToClassDto, CreateClassDto } from "../class/classDto";

export class ClassDao {
  constructor(private prisma: PrismaClient) {}

  async save(dto: CreateClassDto) {
    return await this.prisma.class.create({
      data: {
        name: dto.name,
      },
    });
  }

  async findById(dto: ClassIdDto) {
    return await this.prisma.class.findUnique({
      where: {
        id: dto.id,
      },
    });
  }

  async isStudentEnrolledInClass(dto: AssignStudentToClassDto) {
    const classEnrollment = await this.prisma.classEnrollment.findFirst({
      where: {
        studentId: dto.studentId,
        classId: dto.classIdDto.id,
      },
    });
    return classEnrollment !== null;
  }

  async enrollStudentInClass(dto: AssignStudentToClassDto) {
    return await this.prisma.classEnrollment.create({
      data: {
        studentId: dto.studentId,
        classId: dto.classIdDto.id,
      },
    });
  }
}
