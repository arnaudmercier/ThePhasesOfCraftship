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
