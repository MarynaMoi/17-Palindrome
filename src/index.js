const word = "A B a";

function isPalindrome(word) {
  const sep = "";
  const downWord = word.toLowerCase().replaceAll(" ", sep);
  return downWord === downWord.split(sep).reverse().join(sep);
}

console.log(
  `${word} - ${isPalindrome(word) ? "це поліндром" : "не є поліндромом"}`
);
