import {fizzbuzz} from "./fizzbuzz";

describe("fizzbuzz", () => {

    test.each([3, 6, 9])
    ('should return `Fizz` when value is %i', (value) => {
        expect(fizzbuzz(value)).toBe("Fizz")
    })

    it('should return `Buzz` when value is 5', () => {
        expect(fizzbuzz(5)).toBe("Buzz")
    })

    it('should return `1` when value is 1', () => {
        expect(fizzbuzz(1)).toBe("1")
    })

});
