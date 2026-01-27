// Between 5 and 15 length, for instance:  not valid: `abc` < 5 not valid: `azertyuiopqsdfghjklm` > 15 not valid
// At least one uppercase letter, for instance `Amazing` valid, not valid `amazing`
// At least one digit, for instance `5days` valid, not valid `fiveDays`
// Response: {result: boolean, errors: string[]}: {result: true, errors: []}

import { PasswordValidator } from "./index";

describe("password validator", () => {
  it("should return a valid response", () => {
    const password = "any";

    const response = PasswordValidator.validate(password);

    expect(response).toEqual({ result: null, errors: [] });
  });
});
