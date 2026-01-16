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

    test.each([1, 8, 34])
    ('should return `%i` as sting when value is not multiple of 3 or 5', (value) => {
        expect(fizzbuzz(value)).toBe(value.toString())
    })

    it('should return `FizzBuzz` when value is multiple of 3 and multiple of 5', () => {
        expect(fizzbuzz(15)).toBe("FizzBuzz")
    })

    it('should reject value that are less than 1', () => {
        expect(() => {
            fizzbuzz(0);
        }).toThrow(RangeError);
    })

    it('should reject value greater than 100', () => {
        expect(() => {
            fizzbuzz(101);
        }).toThrow(RangeError);
    })

});
