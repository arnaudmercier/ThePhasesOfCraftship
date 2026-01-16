export function fizzbuzz(value: number): string {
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
