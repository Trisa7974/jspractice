const longestWord = (sentence) => {
    return sentence
        .split(' ')
        .reduce((longest, current) => current.length > longest.length ? current : longest, "");
}

console.log(longestWord("student from the department of electronics and communication engineering")); 