import { isMissingKeys, isUUID } from "../validation";
import { InvalidRequestBodyException } from "../error/exceptions";

export class CreateStudentDto {
  private constructor(public readonly name: string) {}

  static create(body: unknown): CreateStudentDto {
    if (isMissingKeys(body, ["name"])) {
      throw new InvalidRequestBodyException();
    }

    const { name } = body as { name: string };
    return new CreateStudentDto(name);
  }
}
export class StudentIdDto {
  private constructor(public readonly id: string) {}

  static create(params: unknown): StudentIdDto {
    const { id } = params as { id: string };
    if (!isUUID(id)) {
      throw new InvalidRequestBodyException();
    }
    return new StudentIdDto(id);
  }
}
export class StudentAssignmentIdDto {
  private constructor(public readonly id: string) {}

  static create(params: unknown): StudentAssignmentIdDto {
    const { id } = params as { id: string };
    if (!isUUID(id)) {
      throw new InvalidRequestBodyException();
    }
    return new StudentAssignmentIdDto(id);
  }
}
export class AssignStudentToAssignmentDto {
  private constructor(public readonly studentId: string, public readonly assignmentId: string) {}

  static create(body: unknown): AssignStudentToAssignmentDto {
    if (isMissingKeys(body, ["studentId", "assignmentId"])) {
      throw new InvalidRequestBodyException();
    }

    const { studentId, assignmentId } = body as { studentId: string; assignmentId: string };
    return new AssignStudentToAssignmentDto(studentId, assignmentId);
  }
}
export class GradeStudentAssignmentDto {
  private constructor(public readonly studentAssignmentId: string, public readonly grade: string) {}

  static create(body: unknown): GradeStudentAssignmentDto {
    if (isMissingKeys(body, ["id", "grade"])) {
      throw new InvalidRequestBodyException();
    }
    const { studentAssignmentId, grade } = body as {
      studentAssignmentId: string;
      grade: string;
    };
    if (!["A", "B", "C", "D"].includes(grade)) {
      throw new InvalidRequestBodyException();
    }

    return new GradeStudentAssignmentDto(studentAssignmentId, grade);
  }
}
