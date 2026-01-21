export function isPalindrome(word: string) {
  if (word.split("").reverse().join("") === word) return true;
  return false;
}
