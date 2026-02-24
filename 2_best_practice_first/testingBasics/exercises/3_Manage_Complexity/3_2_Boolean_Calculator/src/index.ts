export class BooleanCalculator {
  static evaluate(expression: string): boolean {
    const tokens = expression.split(" ");
    const postfixs: (boolean | string)[] = [];
    const operators: string[] = [];
    for (const token of tokens) {
      if (token === "TRUE" || token === "FALSE") {
        postfixs.push(token === "TRUE");
      }
      if (token === "OR" || token === "AND" || token === "NOT") {
        operators.push(token);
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
