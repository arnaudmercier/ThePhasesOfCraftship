export class BooleanCalculator {
  static evaluate(expression: string): boolean {
    const tokens = expression.match(/[^\s()]+|[()]/g) || [];
    const postfixs: (boolean | string)[] = [];
    const operators: string[] = [];
    for (const token of tokens) {
      if (token === "TRUE" || token === "FALSE") {
        postfixs.push(token === "TRUE");
      }
      if (token === "NOT" || token === "OR" || token === "AND") {
        let lastOperator = operators[operators.length - 1];
        while (
          operators.length !== 0 &&
          lastOperator !== "(" &&
          precedence(lastOperator) >= precedence(token)
        ) {
          postfixs.push(operators.pop()!);
          lastOperator = operators[operators.length - 1];
        }
        operators.push(token);
      }
      if (token === "(") {
        operators.push(token);
      }
      if (token === ")") {
        const lastOperator = operators[operators.length - 1];
        while (operators.length !== 0 && lastOperator !== "(") {
          const lastOperator = operators[operators.length - 1];
          postfixs.push(operators.pop()!);
        }
        if (operators.length !== 0) {
          operators.pop();
        }
      }
    }
    while (operators.length > 0) {
      postfixs.push(operators.pop()!);
    }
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
