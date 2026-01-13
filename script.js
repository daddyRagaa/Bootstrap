// let heroes=["Spiderman","Ironman","Hulk","Thor","Black Widow"];

// for(let i=1; i<heroes.length;i++){
//     console.log(heroes[i]);
// }


// let marks=[85,97,44,37,76,60];


// let sum=0;
// for(let i=1; i<=5;i++){
//     sum= sum + i;
    
// }
// console.log("sum=",sum);

// let students={
//     name:"John",
//     age:21,
//     city:"New York"
// };

// for(let key in students){
//     console.log("key=",key,"value=",students[key]);
// }

// let i=1;
// for(i=1;i<=100;i++){
//     console.log(i);
// }

// let num=prompt("Enter a number:");
// if(num%5===0){
//     console.log(num,"is multiple of 5");
// }else{console.log(num,"is not multiple of 5");}

// let num=prompt("Enter a number");
// if(num%2===0){
//     console.log(num,"is even");
// }
// else{
//     console.log(num,"is odd");
// }


let Grades=prompt("Enter your grade:");
if(Grades>=0 && Grades<49){
    console.log("F");
    }
    else if(Grades>=50 && Grades<60){
        console.log("D");
    }
    else if(Grades>=60 && Grades<70){
        console.log("C");
    }
    else if(Grades>=70 && Grades<80){
        console.log("B");
    }
    else if(Grades>=80 && Grades<=100){
        console.log("A");
    }