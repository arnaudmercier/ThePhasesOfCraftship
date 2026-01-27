export class PasswordValidator {
  static validate(password: string) {
    if(password.length <= 5) {
      return { result: false, errors: ['Password must have at least a 5 characters long.'] };
    }
    if(password.length >= 15) {
      return { result: false, errors: ['Password must have at most 15 characters long.'] };
    }
    if(!/[A-Z]/.test(password)) {
        return { result: false, errors: ['Password must have at least one uppercase letter.'] };
    }
    return { result: null, errors: [] };
  }
}
