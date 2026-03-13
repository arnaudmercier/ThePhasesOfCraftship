import { prisma } from "../database";
import { AssignmentNotFoundException, StudentNotFoundException } from "../error/exceptions";

export class StudentService {
  async createStudent(name: string) {
    return await prisma.student.create({ data: { name } });
  }
  async getAllStudents() {
    const students = await prisma.student.findMany({
      include: {
        classes: true,
        assignments: true,
        reportCards: true,
      },
      orderBy: {
        name: "asc",
      },
    });
    return students;
  }
  async getStudentById(id: string) {
    const student = await prisma.student.findUnique({
      where: {
        id,
      },
      include: {
        classes: true,
        assignments: true,
        reportCards: true,
      },
    });

    if (!student) {
      throw new StudentNotFoundException();
    }
  }
  async assignStudentToCAssignment(studentId: string, assignmentId: string) {
    // check if student exists
    const student = await prisma.student.findUnique({
      where: {
        id: studentId,
      },
    });

    if (!student) {
      throw new StudentNotFoundException();
    }

    // check if assignment exists
    const assignment = await prisma.assignment.findUnique({
      where: {
        id: assignmentId,
      },
    });

    if (!assignment) {
      throw new AssignmentNotFoundException();
    }

    return await prisma.studentAssignment.create({
      data: {
        studentId,
        assignmentId,
      },
    });
  }
  async submitStudentAssignment(id: string) {
    // check if student assignment exists
    const studentAssignment = await prisma.studentAssignment.findUnique({
      where: {
        id,
      },
    });

    if (!studentAssignment) {
      throw new AssignmentNotFoundException();
    }

    return await prisma.studentAssignment.update({
      where: {
        id,
      },
      data: {
        status: "submitted",
      },
    });
  }
  async gradeStudentAssignment(id: string, grade: string) {
    // check if student assignment exists
    const studentAssignment = await prisma.studentAssignment.findUnique({
      where: {
        id,
      },
    });

    if (!studentAssignment) {
      throw new StudentNotFoundException();
    }

    return await prisma.studentAssignment.update({
      where: {
        id,
      },
      data: {
        grade,
      },
    });
  }
  async getStudentSubmittedAssignments(id: string) {
    // check if student exists
    const student = await prisma.student.findUnique({
      where: {
        id,
      },
    });

    if (!student) {
      throw new StudentNotFoundException();
    }

    return await prisma.studentAssignment.findMany({
      where: {
        studentId: id,
        status: "submitted",
      },
      include: {
        assignment: true,
      },
    });
  }
  async getStudentGrades(id: string) {
    // check if student exists
    const student = await prisma.student.findUnique({
      where: {
        id,
      },
    });

    if (!student) {
      throw new StudentNotFoundException();
    }

    return await prisma.studentAssignment.findMany({
      where: {
        studentId: id,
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
