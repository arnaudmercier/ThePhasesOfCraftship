export function fizzbuzz(value: number): string {
    if(value % 3 === 0) {
        return "Fizz";
    } else if(value % 5 === 0) {
        return 'Buzz';
    }
    return value.toString()
}
