import { PrismaClient } from "@prisma/client";

export class StudentDao {
  constructor(private prisma: PrismaClient) {}

  async create(name: string) {
    return await this.prisma.student.create({ data: { name } });
  }

  async findById(id: string) {
    return await this.prisma.student.findUnique({
      where: {
        id,
      },
      include: {
        classes: true,
        assignments: true,
        reportCards: true,
      },
    });
  }

  async exists(id: string) {
    const exists = await this.prisma.student.findUnique({
      where: {
        id: id,
      },
    });
    return exists !== null;
  }

  async findAll() {
    return await this.prisma.student.findMany({
      include: {
        classes: true,
        assignments: true,
        reportCards: true,
      },
      orderBy: {
        name: "asc",
      },
    });
  }

  async assignStudent(studentId: string, assignmentId: string) {
    return this.prisma.studentAssignment.create({
      data: {
        studentId,
        assignmentId,
      },
    });
  }

  async submitStudentAssignment(id: string) {
    return this.prisma.studentAssignment.update({
      where: {
        id,
      },
      data: {
        status: "submitted",
      },
    });
  }

  async studentAssignmentExists(id: string) {
    return await this.prisma.studentAssignment.findUnique({
      where: {
        id,
      },
    });
  }

  async gradeStudentAssignment(studentId: string, grade: string) {
    return await this.prisma.studentAssignment.update({
      where: {
        id: studentId,
      },
      data: {
        grade,
      },
    });
  }

  async findStudentSubmittedAssignments(studentId: string) {
    return await this.prisma.studentAssignment.findMany({
      where: {
        studentId: studentId,
        status: "submitted",
      },
      include: {
        assignment: true,
      },
    });
  }

  async findStudentGrades(studentId: string) {
    return await this.prisma.studentAssignment.findMany({
      where: {
        studentId: studentId,
        status: "submitted",
        grade: {
          not: null,
        },
      },
      include: {
        assignment: true,
      },
    });
  }
}
