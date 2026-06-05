/*
function functionName(parameters){
// code to be executed
retturn result;//optional return statement;
}
*/

//..find sum of two number...

var a=5;
var b=10;
var sum=a+b;
console.log(sum);

var a=35;
var b=10;
var sum=a+b;
console.log(sum);

var a=15;
var b=10;
var sum=a+b;
console.log(sum);

var a=5;
var b=20;
var sum=a+b;
console.log(sum);
// using function....

function add(a,b){
return a+b;
}
console.log(add(5,5));
console.log(add(15,50));

// function decleration...........
/*
function greet(){
console.log("welocome to thapa technical");
}
greet()
*/

function add(){
    var a=5,
    b=10;
    console.log(a+b);
}
add();

// function Parameter........
/*
function greet(parameter1,parameter2,.......){
    console.log("best js course")
}
    greet(argument1,argument2.......)
*/

function greet(name){
    console.log("hello "+ name + ",welcome to thapa technical js course");
}
greet("Ram");
greet("sita");

//..........function expression......

var results= function sum(a,b){
    console.log(a+b);
}
results(10,56);

//......Anonymous Function.......
//aaisa function jiska koii  name kaa aata pata nhi ho like

var results= function(a,b){
    console.log(a+b);
}
results(10,60);

function add(a,b){
    return a+b;
}
console.log(add(23,7));
console.log(add(5,34));

// .... immideate inbook function.....

(function(a,b){
    console.log(a+b);
})(5,10);

//.............or.......

var result=(function(a,b){
    console.log(a+b);
    return a+b;
})(5,70);
console.log("the sum of two number is" + result);

//.......Ecmascript Timeline........
//******** LET and CONST.......
//CONST kaa value change nhi kar skte hain

// var  myFavWorldBestName="Harsh";
// var myFavWorldBestName="Pooja";
// console.log( myFavWorldBestName);

const myFavWorldBestName="Harsh";
 //myFavWorldBestName="Pooja";
console.log( myFavWorldBestName);

//.....example with the help of LET key word;;;;;

let name="harsh";
if(true){
    let name="pooja";
    console.log(name);
}
name="kush";
console.log(name);

//........string tamplet..........
let firstName="harsh";
let lastName="upadhyay";
//let fullName= firstName +lastName;
let fullName=`${firstName} ${lastName}`
console.log(fullName);

// ....default parameter.......

function jod(a,b=15){
    return a+b;
}
console.log(jod(7,45));

// ....fat arrow function....

// const addition=function(a,b){
//     let result=`the sum of ${a} and ${b} is ${a+b}`;
//     console.log(result);
// }
// addition(5,5)
// ; traditional funcrtion||^

const addition=(a,b)=> {
 let result=`the sum of ${a} and ${b} is ${a+b}`;
 console.log(result);
}
addition(5,67) //.  fat arrow
//'''''''OR.......
const additio=(a,b)=>console.log(`the sum of ${a} and ${b} is $(a+b).`);
additio(45,45);

const square = (a)=>`the square of ${a} is ${a*a}`;
console.log(square(6));
// .......practice question....
// create calculator using function..

function calculator(a,b,operator){
    let result;
    switch(operator){
        case "+":
            return result=a+b;
        case "-":
            return result=a-b;
        case "*":
            return result=a*b;
        case "/":
            return result=a/b;
        default: console.log("wrong operator");
    }
}
console.log(calculator(10,5,"+"))
console.log(calculator(10,5,"-"))
console.log(calculator(10,5,"*"))
console.log(calculator(10,4,"/"))

//.   write a function reverse a string

// const isRev=(str)=>{
//     for(let char=0;char<=str.length;char++){
//         console.log(str[char])
//     }
// };
// isRev("harsh upadhyay");

const isRev=(str)=>{
    let rev="";
    for(let char=str.length-1;char>=0;char--){
        //console.log(str[char])
        rev = rev + str[char];
    }
    return rev;
};
//isRev("harsh upadhyay");
console.log(isRev("harsh upadhyay"));
