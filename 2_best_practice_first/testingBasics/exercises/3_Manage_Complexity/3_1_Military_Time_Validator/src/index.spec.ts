/*
Military Time Validator

Valid range samples:
"01:12 - 14:32"
"22:00 - 23:12"
"00:00 - 23:59"

Invalid range samples:
"00:00 - 24:00" (24:00 is not a valid time)
"12:60 - 13:00" (60 is not a valid minute)
"12:30 - 12:30" (start and end times are the same)
"14:00 - 13:00" (end time is before start time)
 */

import { MilitaryRangeTime } from "./index";

describe("military time validator", () => {
  it("should be a valid range time", () => {
    expect(MilitaryRangeTime.isValid("00:00 - 00:01")).toBeTruthy();
  });
  it("should have a a length of 13", () => {
    expect(MilitaryRangeTime.isValid("00:00 00:01")).toBeFalsy();
  });
});
