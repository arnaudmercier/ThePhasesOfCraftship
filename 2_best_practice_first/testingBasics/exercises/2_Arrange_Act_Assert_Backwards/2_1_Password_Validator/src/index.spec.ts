// Between 5 and 15 length, for instance:  not valid: `abc` < 5 not valid: `azertyuiopqsdfghjklm` > 15 not valid
// At least one uppercase letter, for instance `Amazing` valid, not valid `amazing`
// At least one digit, for instance `5days` valid, not valid `fiveDays`
// Response: {result: boolean, errors: string[]}: {result: true, errors: []}

import { PasswordValidator } from "./index";

describe("password validator", () => {
  it("should return a successful response", () => {
    const password = "anyPassword1";

    const response = PasswordValidator.validate(password);

    expect(response).toEqual({ result: true, errors: [] });
  });

  const invalidPasswordTestCases = [
    {
      password: "Pwd1",
      expectedErrors: ['Password must have at least a 5 characters long.'],
      description: "should reject password with size less than or equal to 5"
    },
    {
      password: "TrulyTooLongPassword2",
      expectedErrors: ['Password must have at most 15 characters long.'],
      description: "should reject password with size greater than or equal to 15"
    },
    {
      password: "no_uppercase3",
      expectedErrors: ['Password must have at least one uppercase letter.'],
      description: "should reject password without uppercase letter"
    },
    {
      password: 'NoDigit',
      expectedErrors: ['Password must have at least one digit.'],
      description: "should reject password without digit"
    },
    {
      password: "pwd",
      expectedErrors: [
        "Password must have at least a 5 characters long.",
        "Password must have at least one uppercase letter.",
        "Password must have at least one digit."
      ],
      description: "should return multiple errors"
    },

  ];
  test.each(invalidPasswordTestCases)(
    "$description for password: '$password'",
    ({ password, expectedErrors }) => {
      const response = PasswordValidator.validate(password);

      expect(response.result).toBeFalsy();
      expect(response.errors).toEqual(expectedErrors);
    }
  );
});
