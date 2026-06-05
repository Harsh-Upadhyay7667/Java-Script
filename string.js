//string in javascript are a fundamental data type that represent the equence of character.
/*Note:
 string created with single and double quotes work the same.
 andt here is no difference between the two.
 */

 // String Properties:
 // length:-proprties that return the length of the string(number of character).

    const str="Hello World";
    console.log(str.length);
    //including space n all
   /* 
 Escape character:- Used in js backslash\ is used an escape character.
 it allow you to include special character in a String.
     code  Result   Description
      \'.     '       Single quote
      \"    "       Double quote
      \\      \      Backslash
      */
 let text="My name is thapa technical & i am full stack devloper.";
 let text1='My name is "thapa technical" & i am full stack devloper.';
  let text2="My name is 'thapa technical' & \n i am \"full stack\" devloper.";
 console.log(text);
 console.log(text1);
 console.log(text2);

 //String Search Methods......
 //index():-
 let text3="harshit kumar";
 console.log(text3.indexOf("kumar"));

 //convert string to array...
 let strArr=Array.from(text3);
 console.group(strArr);
 // with index number.....
 let strMap=strArr.map((curElem,index)=>`${curElem} - ${index}`);
 console.log(strMap);

 // lastIndex():-
                // lastIndexOf(searchString)
                // lastIndexOf("searchString",position)
 let text4= "Hello javascript welcome to our world best javascript course";
 let index=text4.lastIndexOf("javascript");
 //let index=text4.lastIndexOf("javascript",40);
 console.log(index);

 // search method():-it return a index number...
 let text5= "Hello JavaScript welcome to our world best JavaScript course";
 let search=text5.search(/Javascript/i);// here i is not see case sensitive...
 console.log(search);

 // Match Method():-
  let text6= "Hello JavaScript welcome to our world best JavaScript course";
  let result=text6.match("JavaScript");
  console.log(result);

  // MatchAll():-
  let text7= "Hello JavaScript welcome to our world best JavaScript course";
  let resul1=text7.matchAll("javascript");
  let resul1t=text7.matchAll("JavaScript");
  console.log(resul1);
  console.log(...resul1t);
  //...........or.............

  for(let item of resul1t){
    console.log(item);
  }

  // Includes():-return true if thr string contains the specifird value,otherwise false
  let tex= "Hello JavaScript welcome to our world best JavaScript course";
  let includeResul=tex.includes("Java");
  let includeResult=tex.includes("Javac");
  console.log(includeResul);
  console.log(includeResult);

  //startsWith():
  let te= "Hello JavaScript welcome to our world best JavaScript course";
  let includeResult1=te.startsWith("welcome");
  let includeResult2=te.startsWith("Hello");
  console.log(includeResult1);
  console.log(includeResult2);

  //endsWith():-
  let t= "Hello JavaScript welcome to our world best JavaScript course";
  let includeResult3=te.endsWith("welcome");
  let includeResult4=te.endsWith("course");
  console.log(includeResult3);
  console.log(includeResult4);

  // Extracting String Parts:.......
  /* slice():- slice extracts part of a string and return extracted part in a new string.
   script count position from 0;
  slice() extracts up to but no including indexend.
  */
 let textt="Hello JavaScript,welocome to our world best java script course";
 let resultt=textt.slice(6);
 let resultt2=textt.slice(6,15);
 console.log(resultt);
 console.log(resultt2);

 //..........substring:-...
 let textt1="Hello JavaScript,welocome to our world best java script course";
 let result3=textt1.substring(-6);
 console.log(result3);

 //.....interwiew question....
  let textt2="Hello JavaScript,welocome to our world best java script course";
  let resultt3=textt2.slice(1);
  let resultt4=textt2.replace("H","");
  let resultt5=textt2.substring(1);
  console.log(resultt3);
  console.log(resultt4);
  console.log(resultt5);
 
  //.....Extracting String Character.....
  //......charAT():-return the cahracter at a specified position method:
  let textt3="Hello JavaScript,welocome to our world best java script course";
  let result6=textt3.charAt(6);
  let result7=textt3.charAt(-6);// empty string
  console.log(result6);
  console.log(result7);
 // .......charCodeAt():-......
 let textt4="Hello JavaScript,welocome to our world best java script course";
  let result8=textt4.charCodeAt(6);
  let result9=textt4.charCodeAt(-6);
  console.log(result8);
  console.log(result9);

 //......at():- it returns negative index value...
  let textt5="Hello JavaScript,welocome to our world best java script course";
  let resul=textt5.at(6);
  let resu=textt5.at(-6);
  console.log(resul);
  console.log(resu);

  //..toUpperCase and toLowerCase convert....
  const str1="JavaScript";
  console.log(str1.toUpperCase());
  console.log(str1.toLowerCase());
  
  //..trim:- remove whitespace from both ends of the string.
  const str2=" Hello, World  ";
  console.log(str2.length);
  let trimStr=str2.trim();
  console.log(trimStr);
  console.log(trimStr.length);

  // slpit:- that convert string to array.
  const str3="apple,orange,banana";
  let strarr=str3.split(",");
  let strarr1=str3.split(",").reverse();
  console.log(strarr);
  console.log(strarr1);

  //.....interview question.....
 //  1.  Write a javascript function that print the letters 'a' through 'z' in the console.you should 
 //   use loop to iterate through the letter and print each one on a new line?
  console.log("a".charCodeAt(0));
  console.log("z".charCodeAt(0));
  for(let char=97;char<=122;char++){
  console.log(String.fromCharCode(char));
  }

 // 2. write a functio to count the number of vowels in a string?
  
 const countVowel=(str)=>{
 const vowel="aeiou";
 let count =0;
 for(let char of vowel){
  //console.log(str.includes(char));
  if(str.includes(char)){
    count++;
  }
 }
 return count;
 };
 console.log(countVowel("Hello world"));

 //3. write a function tp check if all the vowels present in a string or not?

 const checkAllVowelPresentOrNot=(str)=>{
 const vowels="aeiou";
 for(let char of vowels){
  //console.log(str.includes(char));
  if(!str.includes(char)){
    return false;
  }
 }
 return true;
 };
 console.log(checkAllVowelPresentOrNot("my  name is harsh upadhyay"));

 //4. write a javascript function to check if the given string is pangram or not?
 
 const pangramChecker=(str)=>{
 let inputArr= str.toLowerCase().split("");
// console.log(inputArr);
 const values = inputArr.filter((curElem)=>
  curElem.charCodeAt()>= "a".charCodeAt()&&
  curElem.charCodeAt()<= "z".charCodeAt());
  console.log(values);
  return([...new Set(values)].length==26);
 };
 console.log(pangramChecker("the quick brown fox jumps ove the lazy dog"));