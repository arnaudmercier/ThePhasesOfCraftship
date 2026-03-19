import {
  ClassNotFoundException,
  StudentAlreadyEnrolledException,
  StudentNotFoundException,
} from "../error/exceptions";
import { ClassDao } from "../database/classDao";
import { AssignmentDao } from "../database/assignmentDao";
import { StudentDao } from "../database/studentDao";

export class ClassService {
  constructor(
    private classDao: ClassDao,
    private assignmentDao: AssignmentDao,
    private studentDao: StudentDao
  ) {}

  async getAssignmentsForClass(id: string) {
    const cls = await this.classDao.findById(id);
    if (!cls) {
      throw new ClassNotFoundException();
    }
    return await this.assignmentDao.findByClassId(id);
  }

  async createClasses(name: string) {
    return await this.classDao.save(name);
  }

  async assignStudentToClass(studentId: string, classId: string) {
    const student = await this.studentDao.exists(studentId);
    if (!student) {
      throw new StudentNotFoundException();
    }

    const cls = await this.classDao.findById(classId);
    if (!cls) {
      throw new ClassNotFoundException();
    }

    const isStudentEnrolledInClass = await this.classDao.isStudentEnrolledInClass(
      studentId,
      classId
    );
    if (isStudentEnrolledInClass) {
      throw new StudentAlreadyEnrolledException();
    }

    return await this.classDao.enrollStudentInClass(studentId, classId);
  }
}
