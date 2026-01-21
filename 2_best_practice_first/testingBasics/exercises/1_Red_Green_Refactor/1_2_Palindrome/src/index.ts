function reverse(value: string) {
  return value.split("").reverse().join("");
}

export function isPalindrome(word: string) {
  const wordWithoutSpace = word.replace(/\s/g, "");
  if (reverse(wordWithoutSpace).toLowerCase() === wordWithoutSpace.toLowerCase())
    return true;
  return false;
}
