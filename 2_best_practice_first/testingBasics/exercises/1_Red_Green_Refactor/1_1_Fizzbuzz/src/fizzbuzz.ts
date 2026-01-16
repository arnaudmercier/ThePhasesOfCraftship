export function fizzbuzz(value: number): string {
    rejectValueOutOfTheRange(value);

    if (isMultipleOf(value, 3) && isMultipleOf(value, 5)) {
        return "FizzBuzz";
    } else if (isMultipleOf(value, 3)) {
        return "Fizz";
    } else if (isMultipleOf(value, 5)) {
        return 'Buzz';
    }
    return value.toString()
}

function rejectValueOutOfTheRange(value: number) {
    if (value < 1 || value > 100) {
        throw new RangeError('value must be between 1 and 100');
    }
}

function isMultipleOf(dividend: number, divisor: number) {
    return dividend % divisor == 0;
}
