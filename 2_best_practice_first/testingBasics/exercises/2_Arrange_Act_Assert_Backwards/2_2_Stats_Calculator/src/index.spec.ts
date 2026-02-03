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
  test.each([
    {
      min: -8,
      sequences: [2, 4, 21, -8, 53, 40],
      description: "positive and negative numbers",
    },
    { min: 0, sequences: [10, 5, 0, 1, 3], description: "positive sequence" },
    {
      min: -21,
      sequences: [-10, -5, -1, -21, -3],
      description: "negative sequence",
    },
  ])(
    "should calculate $min as the min value for $description: $sequences",
    ({ min, sequences }) => {
      const statistics = StatsCalculator.calculate(sequences);

      expect(statistics.min).toEqual(min);
    }
  );
  test.each([
    {
      max: 53,
      sequences: [2, 4, 21, -8, 53, 40],
      description: "positive and negative numbers",
    },
    { max: 10, sequences: [10, 5, 0, 1, 3], description: "positive sequence" },
    {
      max: -1,
      sequences: [-10, -5, -1, -21, -3],
      description: "negative sequence",
    },
  ])(
    "should calculate $max as the max value for $description: $sequences",
    ({ max, sequences }) => {
      const statistics = StatsCalculator.calculate(sequences);

      expect(statistics.max).toEqual(max);
    }
  );
  test.each([
    {
      count: 6,
      sequences: [2, 4, 21, -8, 53, 40],
      description: "positive and negative numbers",
    },
    { count: 5, sequences: [10, 5, 0, 1, 3], description: "positive sequence" },
    {
      count: 4,
      sequences: [-10, -5, -1, -21],
      description: "negative sequence",
    },
  ])(
    "should calculate $count as the number of elements for $description: $sequences",
    ({ count, sequences }) => {
      const statistics = StatsCalculator.calculate(sequences);
      expect(statistics.count).toEqual(count);
    }
  );
  test.each([
    {
      average: 18.666666666666668,
      sequences: [2, 4, 21, -8, 53, 40],
      description: "positive and negative numbers",
    },
    {
      average: 3.8,
      sequences: [10, 5, 0, 1, 3],
      description: "positive sequence",
    },
    {
      average: -9.25,
      sequences: [-10, -5, -1, -21],
      description: "negative sequence",
    },
  ])(
    "should calculate $average as the average value for $description: $sequences",
    ({ average, sequences }) => {
      const statistics = StatsCalculator.calculate(sequences);
      expect(statistics.average).toEqual(average);
    }
  );
});
