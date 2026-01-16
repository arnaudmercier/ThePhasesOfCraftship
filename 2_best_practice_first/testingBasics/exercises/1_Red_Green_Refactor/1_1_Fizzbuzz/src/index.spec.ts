import {fizzbuzz} from "./fizzbuzz";

describe("fizzbuzz", () => {

    test.each([3, 6, 9])
    ('should return `Fizz` when value(%i) is multiple of 3', (value) => {
        expect(fizzbuzz(value)).toBe("Fizz")
    })

    test.each([5, 10, 20])
    ('should return `Buzz` when value(%i) is multiple of 5', (value) => {
        expect(fizzbuzz(value)).toBe("Buzz")
    })

    it('should return `1` when value is 1', () => {
        expect(fizzbuzz(1)).toBe("1")
    })

    it('should return `FizzBuzz` when value is multiple of 3 and multiple of 5', () => {
        expect(fizzbuzz(15)).toBe("FizzBuzz")
    })

});
