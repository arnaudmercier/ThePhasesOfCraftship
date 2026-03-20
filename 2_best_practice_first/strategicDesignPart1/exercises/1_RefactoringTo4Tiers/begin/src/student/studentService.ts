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
    return await this.studentDao.create(dto);
  }

  async getAllStudents() {
    return await this.studentDao.findAll();
  }

  async getStudentById(dto: StudentIdDto) {
    const student = await this.studentDao.findById(dto);
    if (!student) {
      throw new StudentNotFoundException();
    }
    return student;
  }

  async assignStudentToAssignment(dto: AssignStudentToAssignmentDto) {
    const student = await this.studentDao.exists(dto.studentIdDto);
    if (!student) {
      throw new StudentNotFoundException();
    }

    const assignment = await this.assignmentDao.exists(dto.assignmentIdDto);
    if (!assignment) {
      throw new AssignmentNotFoundException();
    }

    return await this.studentDao.assignStudent(dto);
  }

  async submitStudentAssignment(dto: StudentAssignmentIdDto) {
    const studentAssignment = await this.studentDao.studentAssignmentExists(dto);
    if (!studentAssignment) {
      throw new AssignmentNotFoundException();
    }
    return await this.studentDao.submitStudentAssignment(dto);
  }

  async gradeStudentAssignment(dto: GradeStudentAssignmentDto) {
    const studentAssignment = await this.studentDao.studentAssignmentExists(
      dto.studentAssignmentIdDto
    );
    if (!studentAssignment) {
      throw new AssignmentNotFoundException();
    }

    return await this.studentDao.gradeStudentAssignment(dto);
  }

  async getStudentSubmittedAssignments(dto: StudentIdDto) {
    const student = await this.studentDao.exists(dto);
    if (!student) {
      throw new StudentNotFoundException();
    }

    return await this.studentDao.findStudentSubmittedAssignments(dto);
  }

  async getStudentGrades(dto: StudentIdDto) {
    const student = await this.studentDao.exists(dto);
    if (!student) {
      throw new StudentNotFoundException();
    }

    return await this.studentDao.findStudentGrades(dto);
  }
}
