import { isPalindrome } from "./index";

describe("palindrome checker", () => {
  it.each(['mom', 'wow'])
  ("should return `%s` is a palindrome", (word) => {
    expect(isPalindrome(word)).toBeTruthy();
  });
  it("should return `Mom` is a palindrome regardless of case", () => {
    expect(isPalindrome("Mom")).toBeTruthy();
  });
  it("should return sentence like `Was It A Rat I Saw` is a palindrome", () => {
    expect(isPalindrome("Was It A Rat I Saw")).toBeTruthy();
  });
  it("should return `Momx` is not a palindrome", () => {
    expect(isPalindrome("Momx")).toBeFalsy();
  });
});
