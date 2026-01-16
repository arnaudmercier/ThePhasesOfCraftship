export function fizzbuzz(value: number): string {
    if(value < 1) {
        throw new RangeError('value must be greater than 0')
    }
    if(value > 100) {
        throw new RangeError('value must be greater than 100')
    }

    if (isMultipleOf(value, 3) && isMultipleOf(value, 5)) {
        return "FizzBuzz";
    } else if (isMultipleOf(value, 3)) {
        return "Fizz";
    } else if (isMultipleOf(value, 5)) {
        return 'Buzz';
    }
    return value.toString()
}

function isMultipleOf(dividend: number, divisor: number) {
    return dividend % divisor == 0;
}
