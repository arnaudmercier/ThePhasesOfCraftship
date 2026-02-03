export class StatsCalculator {
  static calculate(sequences: number[]): Statistics {
    return {
      min: this.min(sequences),
      max: this.max(sequences),
      count: this.count(sequences),
      average: this.average(sequences),
    };
  }
  private static average(sequences: number[]) {
    return (
      sequences.reduce((sum, current) => sum + current, 0) /
      this.count(sequences)
    );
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

interface Statistics {
  min: number;
  max: number;
  count: number;
  average: number;
}
