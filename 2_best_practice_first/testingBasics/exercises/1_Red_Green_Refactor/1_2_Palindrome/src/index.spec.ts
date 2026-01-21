/*
 "mom" returns true
"Mom" returns true
"MoM" returns true
"Momx" returns false
"xMomx" returns true
"Was It A Rat I Saw" returns true
"Never Odd or Even" returns true
"Never Odd or Even1" returns false
"1Never Odd or Even1" returns true
 */

import { isPalindrome } from "./index";

describe("palindrome checker", () => {
  it("should return `mom` is a palindrome", () => {
    expect(isPalindrome("mom")).toBeTruthy();
  });
  it("should return `wow` is a palindrome", () => {
    expect(isPalindrome("wow")).toBeTruthy();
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
