// switch (fruit) {
//     case "Oranges":
//         console.log("Oranges are $0.59 a pound.");
//         break;

//     case "Mangoes":
//     case "Grapes":
//     case "Bananas":
//     case "Papayas":
//         console.log("Mangoes and papayas are $2.79 a pound.");
//         break;

//     default:
//         console.log("Sorry, we are out of fruit.");
// }






if(fruit === "oranges"){
        console.log("Oranges are $0.59 a pound.");
}else if( fruit === "mangoes" || fruit === "grapes" || fruit === "bananas" || fruit === "papayas"){
     console.log("Mangoes and papayas are $2.79 a pound.");
}else{
    console.log("Sorry, we are out of fruit.");
}

