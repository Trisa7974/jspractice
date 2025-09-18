const isPalindrome = (str) => {
    const reversed = str.split('').reverse().join('');
    return str === reversed;
}
//checking for palindrome
console.log(isPalindrome("aloha")); 

