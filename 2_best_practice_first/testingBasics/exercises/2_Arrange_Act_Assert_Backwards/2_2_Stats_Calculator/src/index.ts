export class StatisticsCalculator {

  static calculate(sequences: number[]) {
    return {
      min: Math.min(
        ...sequences),
    };
  }

}
