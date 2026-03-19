import { prisma } from "../database/database";
import { AssignmentNotFoundException, StudentNotFoundException } from "../error/exceptions";
import { StudentDao } from "../database/studentDao";
import { AssignmentDao } from "../database/assignmentDao";

export class StudentService {
  constructor(private studentDao: StudentDao, private assignmentDao: AssignmentDao) {}

  async createStudent(name: string) {
    return await prisma.student.create({ data: { name } });
  }

  async getAllStudents() {
    return await this.studentDao.findAll();
  }

  async getStudentById(id: string) {
    const student = await this.studentDao.findById(id);
    if (!student) {
      throw new StudentNotFoundException();
    }
    return student;
  }

  async assignStudentToCAssignment(studentId: string, assignmentId: string) {
    const student = await this.studentDao.exists(studentId);
    if (!student) {
      throw new StudentNotFoundException();
    }

    const assignment = await this.assignmentDao.exists(assignmentId);
    if (!assignment) {
      throw new AssignmentNotFoundException();
    }

    return await this.studentDao.assignStudent(studentId, assignmentId);
  }

  async submitStudentAssignment(id: string) {
    const studentAssignment = await this.studentDao.studentAssignmentExists(id);
    if (!studentAssignment) {
      throw new AssignmentNotFoundException();
    }
    return await this.studentDao.submitStudentAssignment(id);
  }

  async gradeStudentAssignment(id: string, grade: string) {
    const studentAssignment = await this.studentDao.studentAssignmentExists(id);
    if (!studentAssignment) {
      throw new AssignmentNotFoundException();
    }

    return await this.studentDao.gradeStudentAssignment(id, grade);
  }
  async getStudentSubmittedAssignments(id: string) {
    const student = await this.studentDao.exists(id);
    if (!student) {
      throw new StudentNotFoundException();
    }

    return await this.studentDao.findStudentSubmittedAssignments(id);
  }

  async getStudentGrades(id: string) {
    const student = await this.studentDao.exists(id);
    if (!student) {
      throw new StudentNotFoundException();
    }

    return await this.studentDao.findStudentGrades(id);
  }
}
