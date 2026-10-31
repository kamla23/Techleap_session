// let x = 5;
// console.log('The value of x++ is:', x++);
// console.log('The value of x after x++ is:', x);
// console.log('The value of ++x is:', ++x);
// console.log('The value of x-- is:', x--);
// console.log('The value of x after x-- is:', x);
// console.log('The value of --x is:', --x);
// console.log('The value of x is:', x);


// Type conversion

// console.log(Number("123"));  //String contains valid numeric value → converted to number successfully.//
// console.log(Number("abc"));  // "abc" is not a number → JavaScript cannot convert → returns NaN//
// console.log(Number(true));  //Boolean conversion rule: true = 1, false = 0//
// console.log(Number(false));
// console.log(Number(null));    // null means "empty value"  , When converted to number → JavaScript treats it as 0.//
// console.log(Number(undefined));  // undefined means "value not assigned"   JavaScript does not know what number to convert → so NaN.//


// console.log(Boolean(0));   // false   -  0 is falsy value.//
// console.log(Boolean(1));  // true  - Any non-zero number is truthy.//
// console.log(Boolean(-1));  // true  -  Negative numbers are also truthy.//
// console.log(Boolean(""));   // false - Empty string is falsy.//
// console.log(Boolean("Hello")); // true - Non-empty string is truthy.//
// console.log(Boolean(null));  // false - null is falsy.//
// console.log(Boolean(undefined));  // false - undefined is falsy.


// console.log(true); // true  -  boolean
// console.log(+true) // 1  - 

// console.log(x);
// console.log(window);

//==============================//

// console.log("A" == "A");
// console.log("Leela" == "Leela");

// console.log("A" > "A");
// console.log("Z" > "A");
// console.log("Bee" > "Be");
// console.log('Blue' > 'Blow');
// console.log('Blue' > 'blow');

// console.log("apple" < "banana");
// console.log("grape" > "grapefruit");
// console.log("Cat" === "cat");


//======================= 20/02/2026===============//


// let age = 18;
// if (age < 5) {
//     console.log("You are a baby.");
// } else if (age < 13) {
//     console.log("You are a child.");
// } else if (age < 20) {
//     console.log("You are a teenager.");
// } else {
//     console.log("You are an adult.");
// }



// let age = 18;
// let isAdult = (age < 5) ? "You are a baby." :
//               (age < 13) ? "You are a child." :
//               (age < 20) ? "You are a teenager." :
//               "You are an adult."
// console.log(isAdult);


// if("") {
//   console.log("Will print");
// } else {
//   console.log("Will not print");
// }


// if("0") {
//   console.log("Will print");
// } else {
//   console.log("Will not print");
// }

// 'OR' always returns the first truthy value or the last one if no truthy value is present.
// console.log(1 || 0);
// console.log(null || 0 || 1);
// console.log(0 || undefined || NaN || null);
// console.log(0 || true || 1);

// let fName = "";
// let lName = "";
// let nickName = "Kamla";
// console.log("Chanchala" || fName || nickName || lName || "Leela");

// 'AND' always returns the first falsy value or the last one if no falsy value is present. 
// console.log(1 && 0);
// console.log(3 && 6);
// console.log(null && 6);
// console.log(1 && 2 && 3);
// console.log(1 && 2 && null && 3);
// console.log("Chanchala" && fName && nickName && lName && "Leela");

// console.log(null || 2 && 3 || 4);

// if(1 || 0) {
//   console.log("first");
// }


// if(-1 || 0) {
//   console.log("second");
// }

// if(-1 && 0) {
//   console.log("third");
// }

// if(null || -1 && 1) {
//   console.log("forth");
// }



//============================//
// Nullish Operator ---> ??

// It returns first argument if it is not null/undefined. Otherwise, returns next one.
// console.log("Laxmi" ?? "Avantika");

// let fName = undefined;
// let lName = null;
// let nickName = "Amit";
// console.log(fName ?? lName);
// console.log(fName ?? lName ?? nickName);

// console.log(0 || 10);
// console.log(0 ?? 10);


// let length = null;
// let width = null;
// let area = (length ?? 3) * (width ?? 4);
// console.log(area);

// Homework
// let area = length ?? 3 * width ?? 4;
// console.log(area);

// let a = (1 && 2) ?? 3;
// console.log(a);