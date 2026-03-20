import { InvalidRequestBodyException } from "../error/exceptions";
import { isMissingKeys, isUUID } from "../utils/validation";

export class CreateClassDto {
  private constructor(public readonly name: string) {}

  static create(body: unknown): CreateClassDto {
    if (isMissingKeys(body, ["name"])) {
      throw new InvalidRequestBodyException();
    }

    const { name } = body as { name: string };
    return new CreateClassDto(name);
  }
}
export class AssignStudentToClassDto {
  private constructor(public readonly studentId: string, public readonly classIdDto: ClassIdDto) {}

  static create(body: unknown): AssignStudentToClassDto {
    if (isMissingKeys(body, ["studentId", "classId"])) {
      throw new InvalidRequestBodyException();
    }

    const { studentId, classId } = body as { studentId: string; classId: string };
    return new AssignStudentToClassDto(studentId, ClassIdDto.create(classId));
  }
}
class ClassIdDto {
  private constructor(public readonly id: string) {}

  static create(params: unknown): ClassIdDto {
    const { id } = params as { id: string };
    if (!isUUID(id)) {
      throw new InvalidRequestBodyException();
    }
    return new ClassIdDto(id);
  }
}

export default ClassIdDto;
