let Number2 = parseInt(prompt("Nhập số:"));
for(let i = 0;i<=Number2;i++){
    console.log(`Number2[i]`);
}
let count = 0;
if (n%3===0){
    console.log("Fizz");
} else if(n%5===0){
    console.log("Buzz");
} else if(n%3===0 && n%5===0){
    console.log("FizzBuzz");
} else {
    console.log(Number2[i]);
}