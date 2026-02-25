export default class Stack {
  private items: string[] = [];

  push(item: string): void {
    this.items.push(item);
  }

  pop(): string | undefined {
    return this.items.pop();
  }

  peek(): string | undefined {
    return this.items[this.items.length - 1];
  }

  isNotEmpty(): boolean {
    return this.items.length !== 0;
  }

  size(): number {
    return this.items.length;
  }
}
