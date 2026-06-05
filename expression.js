// assignment operator.....
var myfavanaum=15;
var channelName= 'thapa technical'

// arithematic operator......
// ..........addition(+).......
let x=20;
let y=40;
let sum= x+y;
console.log(sum);

//..........subtract............
let a=20;
let b=40;
let sub= a-b;
console.log(sub);

//........multiplication..........
let p=34;
let q=3;
let product=p*q;
console.log(product);

//........division................
let m=80;
let n=20;
let divide=m/n;
console.log(divide);

//........modulo..................
let s=50;
let t=4;
let mod=s%t;
console.log(mod);

var result="hello"/2;
console.log(result);

var result=0.1+0.2;
console.log(result.toFixed(2));

var result=55*"hello";
console.log(result);

//.........string operator.........
var str1 ="hello";
var str2 ="world";
var str3= str1+str2;
var str3= " hello" +str2;
console.log(str3);

//..........comparision operator...........
console.log(5==5);
// strict equal..
console.log(5==="5");
//...........logical operator........
let f=30;
let g=90;
console.log(f>0 && g>0);

//........ternary operator...........

var age =15;
var result= age >= 18? "yes":"No";
console.log(result);

var score= 75;
var result = score>=60 ? "pass": "fail";
console.log(result);

//.......interview question......
console.log(typeof("5" -3));
console.log("5" -3);
console.log(2<12<5);
console.log("20"+10+10);


//.......control statement & lopp........

/*
***if (condition){
// code to be executed if the condition is true.
} else{
    // code to be executed if the condition is false.
    }
*/    

var temp=40;
if(temp>30){
    console.log("let's go to beach");
} else{
    console.log("watch tv at home");
}

//.........vote question........
let person = 19;
let isCitizen=true;
let isRegistered=true;
if(person>=18){
    if(isCitizen){
        if(isRegistered){
            console.log("you are not eligible to vote");
        }else{
            console.log("you are not eligible due to registration");
        }
    }else{
        console.log("you are not eligible due to citizenship ststus");
    }
}else{
    console.log("you are not eligible to vote");
}


// check number is even or not.......
var num= "9";
if(num%2==0){
    console.log("number is even");
}else{
    console.log("odd number");
}

// check the number is prime or not........
// check the number is positive ,negative,zero.....
var num=8;
if(num>0){
    console.log("given number is positive");
}else if(num<0){
    console.log("given number is negative");
}else{
    console.log("given number is equal to zero");
}

//..........Switch statement.............

/*
switch(expression){
case value1:
    code is executed if expression is== value1
    break;
case value2:
    code is executed if expression is== value2
    break;
    more class as be need
default:
    code is executed if  any expression not be mach
}
    */

var day="friday";
switch(day){
    case "Monday":
        console.log("today is monday");
        break;
    case "friday":
         console.log("omg let have a party day");
         break;
    case "sunday":
         console.log("let gomto movie");
         break;
    default:
         console.log("no condition mach");
}

//...................................................
var areaOfShapes="square";
var o=5;
var z=10;
var result;
switch(areaOfShapes){
    case "square":
        result=o*o;
        console.log(result);
        break;
    case "rectangle":
        result=o*z;
        console.log(result);
        break;
    case "circle":
        var r=2;
        result=3.14*(r*r);
        console.log(result);
        break;
    default:
        console.log("no shape mach");
}


//.................while loop.............

/* 
while(condition){
code to be executed as long as the condition is true.
}
*/

let j=1;
while(j<=10){
    console.log(j);
    j++;
}

//..............Do while loop...........

/*
do{
code to executed at least once
}while(condition);
*/

let k=1;
do{
    console.log(k);
    k++;
}while(k<10)

//..................for loop..........
/*
for(initializer; condition;iteration){
// result;
}
*/

for(var w =1;w<=10;w++){
    console.log(w);
}
//............practice.......
var num=1;
while(num<=10){
    console.log("5 * "+ num + " = "+ 5 * num);
   //console.log(5 * ${num} = ${5*num});
    num++;
}
//do while....
// let userInput;
// let positiveNumber;
// do{
//     userInput=prompt('enter any positive number');
//     positiveNumber=parseFloat(userInput);
// }while(isNaN(positiveNumber)||positiveNumber<0);
// console.log("enter a valid positive number",positiveNumber);

/* how i writw infinite looop....
for(;;){

}
*/

// calculate the sum of number from 1 to 10....
var add=0;
for(var num=1;num<=10;num++){
    var add=add+num;
    //console.log(add);
}
console.log(add);

//..write a program check number is prime or not..
var num=13;
var isPrime=true;
for(var i=2;i<num;i++){
    if(num%i==0){
        isPrime=false;
        break;
    }
}
if(isPrime){
    console.log('number is prime');
}else{
    console.log('number is composite');
}

// write table .........
for(var w =1;w<=10;w++){
console.log("5 * "+ num + " = "+ 5 * num);
}

//.............leap year..........

var year= 2025;
if((year%4==0 && year%100!=0)||(year%400==0)){
    console.log("it is a leap year",year);
}else{
    console.log("it is a not leap year",year);

}

//.....printing pattern...........

for(var i=1;i<=5;i++){
    var pattern = "";
    for(var w=1; w<=i; w++){
        pattern = pattern + " *";
    }
    console.log(pattern);
}