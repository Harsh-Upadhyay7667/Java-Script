// iterable:- where we use for of loop
// cerate aary........
// using array constructor.......

// let fruits = new Array("Apple","orange","banana");
// console.log(fruits);

// using Array literals..........

// let fruits=[ 'Apple', 'orange', 'banana' ];
// console.log(fruits);

// how to create an empty array.......
// let arr = [];
// console.log(arr);

// .......Accessing Element............

let fruits=[ 'Apple', 'orange', 'banana' ];
 console.log(fruits[0]);

 // .........Modifying Element...........

 let fruit=[ 'Apple', 'orange', 'banana' ];
 fruit[2]="Mango";
 console.log(fruit);

 // ....ARRAY TRANSVERSAL AND ITERATING OVER ARRY......

  let fal=[ 'Apple', 'orange', 'banana','grapes','mango'];
 //. 1:=>.....For of loop is also known as iterable......

//  for(let item of fal){
//     console.log(item);
//  }

 //......for loop.......
 for(let item=0;item<fal.length;item++){
    console.log(fal[item]);
 }

 //..2:=> for in loop..........
 
 for(let item in fal){ // in means:- index number
    console.log(item);
  }

  //.3:=> .........for each...........
// syntax:
    /*
        arrayname. forEach(function callback(currentValue , index,array)){
        // your logic
        },thisValue);
        ...............OR...........

    */
   fal.forEach((currentElement,index,arr) => {
    console.log(`${currentElement} ${index}`);
    //console.log(arr);
   });

   //. 4:=> ......map function......
//  fal.forEach((currentElement,index,arr) => {
//     console.log(`${currentElement} ${index}`);
//  }
//................OR.........
     const myMapArr=fal.map((currentElement,index,arr) => {
    return `${currentElement} ${index}`;
 });
 console.log(myMapArr);


 // write a program to multiply each element with.........

 const number=[1,2,3,4,5];
 number.forEach((currentElement) =>{
 console.log(currentElement*2);
 });
    const doubleValue=number.map((currentElement) =>{
    //console.log(currentElement*2);
    return currentElement*2;
 });
 console.log(doubleValue);

 //..........NOTES.......
 // forEach :- it doesn't return a value.
 // map:- it return a new aaaray containing..
 //! chainings:=======>
 // forEach:= it doesn't return a value so it cannot be directly chining with other aaray.
 // mao:- since it return a new array,you can chain other array method after using map.

 // how to insert, add, replace,and delete element in array(CRUD)-p1
    /* push()
        the push methd that add one or more element to end of an array.
        push method return new length.
        syntax:-
        push(element)
        */
       let fall=[ 'Apple', 'orange', 'banana','grapes','mango'];
       fall.push('guava');
       console.log(fall);
    
       /*Pop()
       method remove last element from an array
       syntax:-
       pop(element)
        */
      const person=['ram','shyam','radha','krishna'];
       person.pop();
       console.log(person);

       /*
       // unshift:- method that add one or more element to the begnning of array.
       syntax:-
       push()
       */
      let faal=[ 'Apple', 'orange', 'banana','grapes','mango'];
       console.log(faal.unshift("guava"));
       console.log(faal);

       /*
       // shift:- method remove first element from an array
       syntax:-
       pop()
       */
      let faall=[ 'Apple', 'orange', 'banana','grapes','mango'];
       console.log(faall.shift("guava"));
       console.log(faall);

       /*
       splice():- method remove and adding elemrnt between the array.
        syntax:-
        splice(stsrt, deleteCount.item1,item2,.......itemN)
        */
        let ful=[ 'Apple', 'orange', 'banana','grapes','mango'];
        ful.splice(1,1)
        ful.splice(1,1,'grapes')
        console.log(ful);

    //............searching in an array.........
    /*
    indexOf():- it returns first index;
    syntax:- indexOf(searchElement,fromIndex)
    */

      const persons=['ram','shyam','radha','krishna'];
       console.log(persons.indexOf('radha'));
    

   /*
   includes():- it return true or false;
   syntax:
   Includes(indexOf(searchElement,fromIndex)
   */
  const personss=['ram','shyam','radha','krishna'];
       console.log(persons.includes('radha'));
       
   // add dec at end of an array?
   const months=['jan','march','april','july'];
    months.splice(months.length,0,'dec');
    console.log(months);

    // what is the return value of sploce method...
    // ans:-it return impty array

    // update march to March update?
      const month=['jan','march','april','july'];
       month.splice(1,1)
        month.splice(1,0,'March')
        console.log(month);

   //..........filter in array........
   /* 
      search+ filter   it return element in array:-
  // ........find Method:-.......
  */
   const numbers=[1,2,3,4,5,6,7,8,6,9];
   const result =numbers.find((currentElement) => {
      return currentElement>5;
   });
   console.log(result);

   //.........find Index.........
   const num=[1,2,3,4,5,6,7,8,6,9];
   const results =numbers.findIndex((currentElement) => {
      return currentElement>5;
   });
   console.log(results);

   //.........filter.......
   const nums=[1,2,3,4,5,6,7,8,6,9];
   const result1 =numbers.filter((currentElement) => {
      return currentElement>4;
   });
    console.log(result1);

    // let say user want to delete value 6 ?
    let value=6;
    const nums1=[1,2,3,4,5,6,7,8,6,9];
    let updateCart= nums1.filter((currentElement) => {
      return currentElement!=value;
   });
    console.log(updateCart);

    // ........how to sort and compare an array..........
    
    const fruitss = ["banana","apple","orange","mango"];
    fruitss.sort();
    console.log(fruitss);

    //compare call back function
    /*
    //syntax:
      const storedNumber=numbers.sort((a,b)=>a-b);
      if(a>b) return 1=> switch the order
      if(b>a) return -1=>keep the order
    */
     const n=[1,2,3,4,5,6,7,8,6,9];
    n.sort((a,b)=>{
      if(a>b) return 1;
      if(b>a) return -1;
    });
    console.log(n);

    // if i want to print opposite number then

    const nu=[1,2,3,4,5,6,7,8,6,9];
    nu.sort((a,b)=>{
      if(a>b) return -1;
      if(b>a) return 1;
    });
    console.log(nu);

    // for ascending order
    const ns=[1,2,3,4,5,6,7,8,6,9];
    ns.sort((a,b)=>{
      if(a>b){
          return 1;
      }else{ if(b>a)
          return -1;
      }
    });
    console.log(ns);

    // for descending....

    const na=[1,2,3,4,5,6,7,8,6,9];
    na.sort((a,b)=>{
      if(a>b){
          return -1;
      }else{ if(b>a)
          return 1;
      }
    });
    console.log(na);

    // very important arrya method....
    // Map(),filter(),reduce(),

    // using map to square each number and create a new array..
    const numb=[1,2,3,4,5,6,7,8,6,9];
    let res=number.map((currentElement)=>currentElement*currentElement);
    console.log(res);
    

    // using the map method ,write a fonction that takes array of  string an dreturn a new array whwre each strin is capatalized.
    
    const faaal = ["banana","apple","orange","mango"];
    const resu=faaal.map((currentElement)=>{return currentElement.toUpperCase()});
    console.log(resu);

    // in lower case...
    const fru =['BANANA', 'APPLE', 'ORANGE', 'MANGO'];
    const resul=fru.map((currentElement)=>{return currentElement.toLowerCase()});
    console.log(resul);

    // using the map method write a function that takes an aary of numbers and array where each number is squared ,but only if its an even number?
    const numbe=[1,2,3,4,5];
    const resultss= numbe.map((currentElement)=>{if(currentElement%2==0){
      return currentElement*currentElement;
    }
    });
    console.log(resultss); //output [ undefined, 4, undefined, 16, undefined ]

    // other method......
    const numbe1=[1,2,3,4,5];
    const results2= numbe.map((currentElement)=>{if(currentElement%2==0){
      return currentElement*currentElement;
    }
    }).filter((currentElement)=>currentElement!=undefined);
    console.log(results2);

    // using map method.write a function and take an array of names and return a new array where each name is prefixed with "Mr"?

    const names=["ram","shyam","mohan"];
    const prefixName=names.map((curName)=>`Mr.${curName}`);
    console.log(prefixName);  
    
    // Reduce Method.........
    const productPrice=[100,200,300,400,500];
    const totalPrice=productPrice.reduce((accum,currentElement)=>{return accum+currentElement});
    console.log(totalPrice);