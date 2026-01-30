export class StatisticsCalculator {

  static calculate(sequences: number[]) {
    return {
      min: Math.min(...sequences),
      max: Math.max(...sequences),
      count: sequences.length,
    };
  }

}
