// Between 5 and 15 length, for instance:  not valid: `abc` < 5 not valid: `azertyuiopqsdfghjklm` > 15 not valid
// At least one uppercase letter, for instance `Amazing` valid, not valid `amazing`
// At least one digit, for instance `5days` valid, not valid `fiveDays`
// Response: {result: boolean, errors: string[]}: {result: true, errors: []}

import { PasswordValidator } from "./index";

describe("password validator", () => {
  it("should return a valid response", () => {
    const password = "anyPassword";

    const response = PasswordValidator.validate(password);

    expect(response).toEqual({ result: null, errors: [] });
  });
  it("should have a size greater than 5", () => {
    const password = "short";

    const response = PasswordValidator.validate(password);

    expect(response.result).toBeFalsy()
    expect(response.errors).toEqual(['Password must have at least a 5 characters long.'])
  });
  it("should have a size less than 15", () => {
    const password = "TrulyTooLongPassword";

    const response = PasswordValidator.validate(password);

    expect(response.result).toBeFalsy()
    expect(response.errors).toEqual(['Password must have at most 15 characters long.'])
  });
  it("should have an uppercase letter", () => {
    const password = "no_uppercase";

    const response = PasswordValidator.validate(password);

    expect(response.result).toBeFalsy()
    expect(response.errors).toEqual(['Password must have at least one uppercase letter.'])
  });
});
