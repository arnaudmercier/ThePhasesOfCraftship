describe("boolean calculator", () => {});
/*
Boolean calculator

1. Single values
"TRUE" -> true
"FALSE" -> false

2. NOT operator

"NOT TRUE" -> false

3. AND operator

"TRUE AND FALSE" -> false
"TRUE AND TRUE" -> true

4. OR operator

"TRUE OR FALSE" -> true
"FALSE OR FALSE" -> false

5. Combination of operators w/ precedence

It should allow you to provide any combination of the operators,
 but it should give precedence in this order:

NOT
AND
OR
Here are some examples:

"TRUE OR TRUE OR TRUE AND FALSE" -> true
"TRUE OR FALSE AND NOT FALSE" -> true

6. Parenthesis

"(TRUE OR TRUE OR TRUE) AND FALSE" -> false
"NOT (TRUE AND TRUE)" -> false

TRUE AND FALSE

1/ convert infix to postfix notation tking care of the precedence

* Slit the string into tokens
* Iterate through the tokens and detect if it is a value or operator
* Store the values and the operators
* operators in stack (push / pop / peek)
* value (bolean) in array called postfixs

2/ evaluate postfix notation
- iterate postfixs and and implement operators

 */
import { BooleanCalculator } from "./index";

describe("boolean calculator", () => {
  it(`should evaluate 'TRUE' to true`, () => {
    const result = BooleanCalculator.evaluate("TRUE");

    expect(result).toBeTruthy();
  });
  it(`should evaluate 'FALSE' to false`, () => {
    const result = BooleanCalculator.evaluate("FALSE");

    expect(result).toBeFalsy();
  });
  test.each([
    ["NOT TRUE", false],
    ["NOT FALSE", true],
    ["TRUE AND FALSE OR NOT FALSE ", true],
  ])('should evaluate with NOT from "%s" to %s', (expression, expected) => {
    const result = BooleanCalculator.evaluate(expression);

    expect(result).toBe(expected);
  });
  test.each([
    ["TRUE OR FALSE", true],
    ["FALSE OR FALSE", false],
    ["FALSE OR FALSE OR TRUE", true],
    ["FALSE AND TRUE", false],
    ["TRUE AND TRUE", true],
    ["TRUE AND FALSE OR NOT FALSE ", true],
  ])('should evaluate "%s" to %s', (expression, expected) => {
    const result = BooleanCalculator.evaluate(expression);

    expect(result).toBe(expected);
  });
  it(`should manage precedence and evaluate 'NOT FALSE AND FALSE' to false`, () => {
    const result = BooleanCalculator.evaluate("NOT FALSE AND FALSE");

    expect(result).toBeFalsy();
  });
  test.each([
    ["FALSE AND (TRUE OR TRUE OR TRUE)", false],
    ["NOT (TRUE AND TRUE)", false],
    ["TRUE AND (FALSE OR TRUE)", true],
  ])('should evaluate expression with parenthesis "%s" to %s', (expression, expected) => {
    const result = BooleanCalculator.evaluate(expression);

    expect(result).toBe(expected);
  });
});
