import {fizzbuzz} from "./fizzbuzz";

describe("fizzbuzz", () => {

    it('should return `Fizz` when value is 3', () => {
        expect(fizzbuzz(3)).toBe("Fizz")
    })

});
