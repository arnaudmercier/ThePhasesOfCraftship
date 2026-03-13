import { prisma } from "../database";
import {
  ClassNotFoundException,
  StudentAlreadyEnrolledException,
  StudentNotFoundException,
} from "../error/exceptions";

export class ClassService {
  async getAssignmentsForClass(id: string) {
    // check if class exists
    const cls = await prisma.class.findUnique({
      where: {
        id,
      },
    });

    if (!cls) {
      throw new ClassNotFoundException();
    }

    return await prisma.assignment.findMany({
      where: {
        classId: id,
      },
      include: {
        class: true,
        studentTasks: true,
      },
    });
  }
  async createClasses(name: string) {
    return await prisma.class.create({
      data: {
        name,
      },
    });
  }
  async assignStudentToClass(studentId: string, classId: string) {
    // check if student exists
    const student = await prisma.student.findUnique({
      where: {
        id: studentId,
      },
    });

    if (!student) {
      throw new StudentNotFoundException();
    }

    // check if class exists
    const cls = await prisma.class.findUnique({
      where: {
        id: classId,
      },
    });

    // check if student is already enrolled in class
    const duplicatedClassEnrollment = await prisma.classEnrollment.findFirst({
      where: {
        studentId,
        classId,
      },
    });

    if (duplicatedClassEnrollment) {
      throw new StudentAlreadyEnrolledException();
    }

    if (!cls) {
      throw new ClassNotFoundException();
    }

    return await prisma.classEnrollment.create({
      data: {
        studentId,
        classId,
      },
    });
  }
}
