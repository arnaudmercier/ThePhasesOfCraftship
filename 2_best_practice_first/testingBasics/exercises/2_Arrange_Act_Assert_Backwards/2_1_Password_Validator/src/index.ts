export class PasswordValidator {
  static validate(password: string) {
    if(password.length <= 5) {
      return { result: false, errors: ['Password must have at least a 5 characters long.'] };
    }
    return { result: null, errors: [] };
  }
}
