function reverse(value: string) {
  return value.split("").reverse().join("");
}

export function isPalindrome(word: string) {
  if (reverse(word) === word) return true;
  return false;
}
