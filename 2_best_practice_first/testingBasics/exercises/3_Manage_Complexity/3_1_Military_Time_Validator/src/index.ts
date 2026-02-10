export class MilitaryRangeTime {

  static isValid(range: string) {
    const validPattern = /^([01]\d|2[0-3]):([0-5]\d) - ([01]\d|2[0-3]):([0-5]\d)$/.test(range);
    let startTime = range.split(" - ")[0];
    let endTime = range.split(" - ")[1];
    const startAndeEndAreNotTheSame = startTime !== endTime;
    const endTimeIsGreaterThanStartTime = endTime > startTime;
    return validPattern && startAndeEndAreNotTheSame && endTimeIsGreaterThanStartTime;
  }

}
