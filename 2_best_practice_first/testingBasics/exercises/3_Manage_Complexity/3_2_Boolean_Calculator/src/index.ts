import Stack from "./stack";

export class BooleanCalculator {
  static evaluate(expression: string): boolean {
    const tokens = expression.match(/[^\s()]+|[()]/g) || [];
    const postfixs = this.toPostfix(tokens);
    return this.evaluatePostfix(postfixs);
  }

  private static toPostfix(tokens: string[]) {
    const postfixs: (boolean | string)[] = [];
    const operators = new Stack();

    for (const token of tokens) {
      if (token === "TRUE" || token === "FALSE") {
        postfixs.push(token === "TRUE");
      }
      if (token === "NOT" || token === "OR" || token === "AND") {
        while (
          operators.isNotEmpty() &&
          operators.peek() !== "(" &&
          precedence(operators.peek()!) >= precedence(token)
        ) {
          postfixs.push(operators.pop()!);
        }
        operators.push(token);
      }
      if (token === "(") {
        operators.push(token);
      }
      if (token === ")") {
        while (operators.isNotEmpty() && operators.peek() !== "(") {
          postfixs.push(operators.pop()!);
        }
        if (operators.isNotEmpty()) {
          operators.pop();
        }
      }
    }
    while (operators.size() > 0) {
      postfixs.push(operators.pop()!);
    }
    return postfixs;
  }

  private static evaluatePostfix(postfixs: (boolean | string)[]): boolean {
    const outputs: boolean[] = [];
    for (const token of postfixs) {
      if (typeof token === "boolean") {
        outputs.push(token);
      }
      if (token === "OR") {
        const right = outputs.pop()!;
        const left = outputs.pop()!;
        outputs.push(left || right);
      }
      if (token === "AND") {
        const right = outputs.pop()!;
        const left = outputs.pop()!;
        outputs.push(left && right);
      }
      if (token === "NOT") {
        const value = outputs.pop()!;
        outputs.push(!value);
      }
    }
    return outputs.pop() || false;
  }
}
function precedence(operator: string): number {
  if (operator === "NOT") return 3;
  if (operator === "AND") return 2;
  if (operator === "OR") return 1;
  return 0;
}
