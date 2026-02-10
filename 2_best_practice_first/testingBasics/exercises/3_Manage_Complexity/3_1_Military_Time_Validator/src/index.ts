export class MilitaryRangeTime {

  static isValid(range: string) {
    return /^([01]\d|2[0-3]):([0-5]\d) - ([01]\d|2[0-3]):([0-5]\d)$/.test(range);
  }

}
