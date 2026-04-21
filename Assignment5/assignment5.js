let a=15;
let b=25;

console.log(a%2)
console.log(a+b)
console.log(a-b)
console.log(a*b)
console.log(a/b)
console.log(a%b)

/*/or/*/

let num1=Number(prompt("Enter 1st number:"));
let num2=Number(prompt("Enter 2nd number:"));
let operator=prompt("Enter operator(+,-,*,/,%):");
let result;
if(operator==="+"){
  result=num1+num2;
}
if(operator==="-"){
  result=num1-num2;
}
else if(operator==="*"){
  result=num1*num2;
}
else if(operator==="/"){
  result=num1/num2;
}
else if(operator==="%"){
  result=num1%num2;
}
else {
  result="Invalid Operator";
}

console.log("Result:",result);