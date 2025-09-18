const capitalizeWords = (str) => {
    return str
        .split(' ')
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ');
}


console.log(capitalizeWords("student from the department of electronics and communication engineering")); 