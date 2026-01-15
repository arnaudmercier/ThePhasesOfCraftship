import {fizzbuzz} from "./fizzbuzz";

describe("fizzbuzz", () => {

    it('should return `Fizz` when value is 3', () => {
        expect(fizzbuzz(3)).toBe("Fizz")
    })

    it('should return `Buzz` when value is 5', () => {
        expect(fizzbuzz(5)).toBe("Buzz")
    })

});
