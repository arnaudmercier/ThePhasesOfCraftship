import { isMissingKeys, isUUID } from "../utils/validation";
import { InvalidRequestBodyException } from "../error/exceptions";

export class CreateAssignmentDto {
  private constructor(public readonly classId: string, public readonly title: string) {}

  static create(body: unknown): CreateAssignmentDto {
    if (isMissingKeys(body, ["classId", "title"])) {
      throw new InvalidRequestBodyException();
    }

    const { classId, title } = body as { classId: string; title: string };
    return new CreateAssignmentDto(classId, title);
  }
}
export class AssignmentIdDto {
  private constructor(public readonly id: string) {}

  static create(params: unknown): AssignmentIdDto {
    const { id } = params as { id: string };
    if (!isUUID(id)) {
      throw new InvalidRequestBodyException();
    }
    return new AssignmentIdDto(id);
  }
}
