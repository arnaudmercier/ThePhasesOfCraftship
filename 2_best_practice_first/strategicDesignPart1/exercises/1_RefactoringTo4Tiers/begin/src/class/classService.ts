import {
  ClassNotFoundException,
  StudentAlreadyEnrolledException,
  StudentNotFoundException,
} from "../error/exceptions";
import { ClassDao } from "../database/classDao";
import { AssignmentDao } from "../database/assignmentDao";
import { StudentDao } from "../database/studentDao";
import ClassIdDto, { AssignStudentToClassDto, CreateClassDto } from "./classDto";

export class ClassService {
  constructor(
    private classDao: ClassDao,
    private assignmentDao: AssignmentDao,
    private studentDao: StudentDao
  ) {}

  async getAssignmentsForClass(dto: ClassIdDto) {
    const cls = await this.classDao.findById(dto);
    if (!cls) {
      throw new ClassNotFoundException();
    }
    return await this.assignmentDao.findByClassId(dto);
  }

  async createClasses(dto: CreateClassDto) {
    return await this.classDao.save(dto);
  }

  async assignStudentToClass(dto: AssignStudentToClassDto) {
    const student = await this.studentDao.exists(dto.classIdDto);
    if (!student) {
      throw new StudentNotFoundException();
    }

    const cls = await this.classDao.findById(dto.classIdDto);
    if (!cls) {
      throw new ClassNotFoundException();
    }

    const isStudentEnrolledInClass = await this.classDao.isStudentEnrolledInClass(dto);
    if (isStudentEnrolledInClass) {
      throw new StudentAlreadyEnrolledException();
    }

    return await this.classDao.enrollStudentInClass(dto);
  }
}
