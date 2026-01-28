export class PasswordValidator {

  static validate(password: string) {
    const errors: string[] = [];
    for (const rule of this.validationRules) {
      if (!rule.isValid(password)) {
        errors.push(rule.errorMessage);
      }
    }
    if (this.isEmpty(errors)) {
      return { result: true, errors: [] };
    }
    return { result: false, errors };
  }

  private static validationRules: ValidationRule[] = [
    {
      isValid: (password: string) => password.length > 5,
      errorMessage: "Password must have at least a 5 characters long.",
    },
    {
      isValid: (password: string) => password.length < 15,
      errorMessage: "Password must have at most 15 characters long.",
    },
    {
      isValid: (password: string) => /[A-Z]/.test(password),
      errorMessage: "Password must have at least one uppercase letter.",
    },
    {
      isValid: (password: string) => /\d/.test(password),
      errorMessage: "Password must have at least one digit.",
    },
  ];
  private static isEmpty(errors: string[]) {
    return errors.length === 0;
  }
}
interface ValidationRule {
  isValid: (password: string) => boolean;
  errorMessage: string;
}
