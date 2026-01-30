export class StatisticsCalculator {

  static calculate(sequences: number[]): Statistics {
    return {
      min: Math.min(...sequences),
      max: Math.max(...sequences),
      count: sequences.length,
      average: sequences.reduce((a, b) => a + b, 0) / sequences.length
    };
  }

}
interface Statistics {
  min: number;
  max: number;
  count: number;
  average: number;
}
