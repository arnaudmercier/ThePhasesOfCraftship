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

test.each([
  ["00:00 - 00:01", true],
  ["22:00 - 23:12", true],
  ["00:00 - 23:59", true],
  ["00:00 00:01", false],
  ["q0$0b x h0*qs", false],
])("%p should be a valid range time", (range, expected) => {
  expect(MilitaryRangeTime.isValid(range)).toBe(expected);
});

it("knows start and end times aren't the same", () => {
  expect(MilitaryRangeTime.isValid("12:30 - 12:30")).toBe(false);
});
it("knows end time is greater then start time", () => {
  expect(MilitaryRangeTime.isValid("14:00 - 13:00")).toBe(false);
});
it("knows end time is greater then start time", () => {
  expect(MilitaryRangeTime.isValid("01:00 - 02:00")).toBe(true);
});
