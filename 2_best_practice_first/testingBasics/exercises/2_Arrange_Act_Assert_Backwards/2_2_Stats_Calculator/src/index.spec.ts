/*
process a sequence of integer numbers
- Without using system Math library
- Given a list of integer numbers: [2, 4, 21, -8, 53, 40]
- determine the following statistics:
  - minimum value = -8
  - maximum value = 53
  - number of elements in the sequence = 6
  - average value = 18.666666666666668
 */

import { StatsCalculator } from "./index";

describe("stats calculator", () => {
  it("should calculate -8 as the min value for sequence [2, 4, 21, -8, 53, 40]", () => {
    const sequences = [2, 4, 21, -8, 53, 40];

    const statistics = StatsCalculator.calculate(sequences);

    expect(statistics.min).toEqual(-8)
  });
  it("should calculate 0 as the min value for positive sequence [10, 5, 0, 1, 3]", () => {
    const sequences = [10, 5, 0, 1, 3];

    const statistics = StatsCalculator.calculate(sequences);

    expect(statistics.min).toEqual(0);
  });
  it("should calculate -21 as the min value for negative sequence [-10, -5, -1, -21, -3]", () => {
    const sequences = [-10, -5, -1, -21, -3];

    const statistics = StatsCalculator.calculate(sequences);

    expect(statistics.min).toEqual(-21);
  });
});
