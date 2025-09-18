const string = "electronics";
const reverse =  (str) => {
    const splt = str.split("");//splitting  the string to array for reverse
    const rev = splt.reverse(); // reverse
    const join = rev.join("");// then join 

    console.log(join);
}
reverse(string);

