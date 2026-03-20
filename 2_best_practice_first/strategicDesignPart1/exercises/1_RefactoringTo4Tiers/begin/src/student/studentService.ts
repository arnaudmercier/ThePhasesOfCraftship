import { AssignmentNotFoundException, StudentNotFoundException } from "../error/exceptions";
import { StudentDao } from "../database/studentDao";
import { AssignmentDao } from "../database/assignmentDao";
import {
  AssignStudentToAssignmentDto,
  CreateStudentDto,
  GradeStudentAssignmentDto,
  StudentAssignmentIdDto,
  StudentIdDto,
} from "./studentDto";

export class StudentService {
  constructor(private studentDao: StudentDao, private assignmentDao: AssignmentDao) {}

  async createStudent(dto: CreateStudentDto) {
    return await this.studentDao.create(dto.name);
  }

  async getAllStudents() {
    return await this.studentDao.findAll();
  }

  async getStudentById(dto: StudentIdDto) {
    const student = await this.studentDao.findById(dto.id);
    if (!student) {
      throw new StudentNotFoundException();
    }
    return student;
  }

  async assignStudentToAssignment(dto: AssignStudentToAssignmentDto) {
    const student = await this.studentDao.exists(dto.studentId);
    if (!student) {
      throw new StudentNotFoundException();
    }

    const assignment = await this.assignmentDao.exists(dto.assignmentId);
    if (!assignment) {
      throw new AssignmentNotFoundException();
    }

    return await this.studentDao.assignStudent(dto.studentId, dto.assignmentId);
  }

  async submitStudentAssignment(dto: StudentAssignmentIdDto) {
    const studentAssignment = await this.studentDao.studentAssignmentExists(dto.id);
    if (!studentAssignment) {
      throw new AssignmentNotFoundException();
    }
    return await this.studentDao.submitStudentAssignment(dto.id);
  }

  async gradeStudentAssignment(dto: GradeStudentAssignmentDto) {
    const studentAssignment = await this.studentDao.studentAssignmentExists(
      dto.studentAssignmentId
    );
    if (!studentAssignment) {
      throw new AssignmentNotFoundException();
    }

    return await this.studentDao.gradeStudentAssignment(dto.studentAssignmentId, dto.grade);
  }

  async getStudentSubmittedAssignments(dto: StudentIdDto) {
    const student = await this.studentDao.exists(dto.id);
    if (!student) {
      throw new StudentNotFoundException();
    }

    return await this.studentDao.findStudentSubmittedAssignments(dto.id);
  }

  async getStudentGrades(dto: StudentIdDto) {
    const student = await this.studentDao.exists(dto.id);
    if (!student) {
      throw new StudentNotFoundException();
    }

    return await this.studentDao.findStudentGrades(dto.id);
  }
}
