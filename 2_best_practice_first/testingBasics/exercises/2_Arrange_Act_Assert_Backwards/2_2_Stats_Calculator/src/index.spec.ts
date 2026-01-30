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

import { StatisticsCalculator } from "./index";

describe("stats calculator", () => {
  const sequences = [2, 4, 21, -8, 53, 40];

  it("should calculate statistics for the sequence", () => {
    const statistics = StatisticsCalculator.calculate(sequences);

    expect(statistics.min).toBe(-8);
  });
  it("should calculate the max value of the sequence", () => {
    const statistics = StatisticsCalculator.calculate(sequences);

    expect(statistics.max).toBe(53);
  });
  it("should calculate the number of elements in the sequence", () => {
    const statistics = StatisticsCalculator.calculate(sequences);

    expect(statistics.count).toBe(6);
  });
  it("should calculate the average value of the sequence", () => {
    const statistics = StatisticsCalculator.calculate(sequences);

    expect(statistics.average).toBe(18.666666666666668);
    });

});
