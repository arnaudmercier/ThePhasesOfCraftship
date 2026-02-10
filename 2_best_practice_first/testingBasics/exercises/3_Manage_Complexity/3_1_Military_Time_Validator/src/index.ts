export class MilitaryRangeTime {

  static isValid(range: string) {
    const validPattern = /^([01]\d|2[0-3]):([0-5]\d) - ([01]\d|2[0-3]):([0-5]\d)$/.test(range);
    const startAndeEndAreNotTheSame = range.split(" - ")[0] !== range.split(" - ")[1];
    return validPattern && startAndeEndAreNotTheSame;
  }

}
