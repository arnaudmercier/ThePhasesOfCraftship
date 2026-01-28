export class PasswordValidator {

  private static validationRules: ValidationRule[] = [
    {
      isValid: (password: string) => password.length > 5,
      errorMessage: 'Password must have at least a 5 characters long.'
    },
    {
      isValid: (password: string) => password.length < 15,
      errorMessage: 'Password must have at most 15 characters long.'
    },
    {
      isValid: (password: string) => /[A-Z]/.test(password),
      errorMessage: 'Password must have at least one uppercase letter.'
    },
    {
      isValid: (password: string) => /\d/.test(password),
      errorMessage: 'Password must have at least one digit.'
    }
  ];

  static validate(password: string) {
    for (const rule of this.validationRules) {
      if (!rule.isValid(password)) {
        return { result: false, errors: [rule.errorMessage] };
      }
    }
    return { result: null, errors: [] };
  }
}
interface ValidationRule {
  isValid: (password: string) => boolean;
  errorMessage: string;
}
