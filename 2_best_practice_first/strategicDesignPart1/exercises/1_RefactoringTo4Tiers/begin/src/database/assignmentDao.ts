import { PrismaClient } from "@prisma/client";
import { AssignmentIdDto, CreateAssignmentDto } from "../assignment/assignmentDto";
import ClassIdDto from "../class/classDto";

export class AssignmentDao {
  constructor(private prisma: PrismaClient) {}

  async exists(assignmentIdDto: AssignmentIdDto) {
    return await this.prisma.assignment.findUnique({
      where: {
        id: assignmentIdDto.id,
      },
    });
  }

  async findById(dto: AssignmentIdDto) {
    return await this.prisma.assignment.findUnique({
      include: {
        class: true,
        studentTasks: true,
      },
      where: {
        id: dto.id,
      },
    });
  }

  async findByClassId(dto: ClassIdDto) {
    return await this.prisma.assignment.findMany({
      where: {
        classId: dto.id,
      },
      include: {
        class: true,
        studentTasks: true,
      },
    });
  }
  async createAssignment(createAssignmentDto: CreateAssignmentDto) {
    return await this.prisma.assignment.create({
      data: {
        classId: createAssignmentDto.classId,
        title: createAssignmentDto.title,
      },
    });
  }
}
