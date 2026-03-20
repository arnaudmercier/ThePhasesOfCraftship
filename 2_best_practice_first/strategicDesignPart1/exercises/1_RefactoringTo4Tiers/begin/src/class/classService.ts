import {
  ClassNotFoundException,
  StudentAlreadyEnrolledException,
  StudentNotFoundException,
} from "../error/exceptions";
import { ClassDao } from "../database/classDao";
import { AssignmentDao } from "../database/assignmentDao";
import { StudentDao } from "../database/studentDao";
import { AssignStudentToClassDto, ClassIdDto, CreateClassDto } from "./classDto";

export class ClassService {
  constructor(
    private classDao: ClassDao,
    private assignmentDao: AssignmentDao,
    private studentDao: StudentDao
  ) {}

  async getAssignmentsForClass(dto: ClassIdDto) {
    const cls = await this.classDao.findById(dto.id);
    if (!cls) {
      throw new ClassNotFoundException();
    }
    return await this.assignmentDao.findByClassId(dto.id);
  }

  async createClasses(createClassDto: CreateClassDto) {
    return await this.classDao.save(createClassDto.name);
  }

  async assignStudentToClass(dto: AssignStudentToClassDto) {
    const student = await this.studentDao.exists(dto.studentId);
    if (!student) {
      throw new StudentNotFoundException();
    }

    const cls = await this.classDao.findById(dto.classId);
    if (!cls) {
      throw new ClassNotFoundException();
    }

    const isStudentEnrolledInClass = await this.classDao.isStudentEnrolledInClass(
      dto.studentId,
      dto.classId
    );
    if (isStudentEnrolledInClass) {
      throw new StudentAlreadyEnrolledException();
    }

    return await this.classDao.enrollStudentInClass(dto.studentId, dto.classId);
  }
}
