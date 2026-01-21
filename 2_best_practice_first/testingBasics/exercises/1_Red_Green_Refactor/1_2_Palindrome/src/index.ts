function reverse(value: string) {
  return value.split("").reverse().join("");
}

export function isPalindrome(word: string) {
  if (reverse(word).toLowerCase() === word.toLowerCase()) return true;
  return false;
}
