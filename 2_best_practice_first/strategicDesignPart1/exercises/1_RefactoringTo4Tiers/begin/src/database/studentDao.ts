import { PrismaClient } from "@prisma/client";
import {
  AssignStudentToAssignmentDto,
  CreateStudentDto,
  GradeStudentAssignmentDto,
  StudentAssignmentIdDto,
  StudentIdDto,
} from "../student/studentDto";

export class StudentDao {
  constructor(private prisma: PrismaClient) {}

  async create(dto: CreateStudentDto) {
    return await this.prisma.student.create({ data: { name: dto.name } });
  }

  async findById(dto: StudentIdDto) {
    return await this.prisma.student.findUnique({
      where: {
        id: dto.id,
      },
      include: {
        classes: true,
        assignments: true,
        reportCards: true,
      },
    });
  }

  async exists(studentIdDto: StudentIdDto) {
    const exists = await this.prisma.student.findUnique({
      where: {
        id: studentIdDto.id,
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

  async assignStudent(dto: AssignStudentToAssignmentDto) {
    return this.prisma.studentAssignment.create({
      data: {
        studentId: dto.studentIdDto.id,
        assignmentId: dto.assignmentIdDto.id,
      },
    });
  }

  async submitStudentAssignment(dto: StudentAssignmentIdDto) {
    return this.prisma.studentAssignment.update({
      where: {
        id: dto.id,
      },
      data: {
        status: "submitted",
      },
    });
  }

  async studentAssignmentExists(dto: StudentAssignmentIdDto) {
    return await this.prisma.studentAssignment.findUnique({
      where: {
        id: dto.id,
      },
    });
  }

  async gradeStudentAssignment(dto: GradeStudentAssignmentDto) {
    return await this.prisma.studentAssignment.update({
      where: {
        id: dto.studentAssignmentIdDto.id,
      },
      data: {
        grade: dto.grade,
      },
    });
  }

  async findStudentSubmittedAssignments(dto: StudentIdDto) {
    return await this.prisma.studentAssignment.findMany({
      where: {
        studentId: dto.id,
        status: "submitted",
      },
      include: {
        assignment: true,
      },
    });
  }

  async findStudentGrades(dto: StudentIdDto) {
    return await this.prisma.studentAssignment.findMany({
      where: {
        studentId: dto.id,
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
