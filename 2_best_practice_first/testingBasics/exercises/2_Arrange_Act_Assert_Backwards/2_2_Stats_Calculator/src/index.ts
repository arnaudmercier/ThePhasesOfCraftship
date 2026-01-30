export class StatisticsCalculator {

  static calculate(sequences: number[]): Statistics {
    return {
      min: Math.min(...sequences),
      max: Math.max(...sequences),
      count: sequences.length,
    };
  }

}
interface Statistics {
  min: number;
  max: number;
  count: number;
}
