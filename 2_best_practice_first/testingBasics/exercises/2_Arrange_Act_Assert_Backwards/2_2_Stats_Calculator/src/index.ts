export class StatsCalculator {
  static calculate(sequences: number[]) {
    return {
      min: this.min(sequences),
      max: this.max(sequences),
      count: this.count(sequences),
    };
  }
  private static count(sequences: number[]) {
    return sequences.length;
  }

  private static max(sequences: number[]) {
    return Math.max(...sequences);
  }

  private static min(sequences: number[]) {
    return Math.min(...sequences);
  }
}
