// let, var, const 

// var 
// var a = 10;
// console.log(a)

// var a = 10;
// var a = 20;
// console.log(a)

// VAR
// var  a;
// a = 20;
// console.log(a)
// {
//     var a = 10;
// }
// console.log(a)

// function abc(){
//     var a = 10;
//     // console.log(a)
// }
// abc();
// console.log(a)

// LET .
// 1. window me add nhi hota.
// let a = 10;
// 2. re declare nhii kar ske
// let a = 10;
// let a = 20;
// 3. re-assign kar skte hain 
// let x = 20;
// x = 30;
// console.log(a)
// 4. block scope he 
// {
//     let a = 20;
// }
// console.log(a)


// 3. CONST 
// 1. window me add nhii hota 
// 2. re declare nhii kar skte
// 3. re assign nhii kar skte .
// 4. block scope he 


// SCOPE => GLOBAL , FUNCTION, BLOCK SCOPE 
// global => apne poore code me kahin bhi use kar skte ho.
// let x = 20;
// {
//     console.log(x)
// }

// function => sirf function ke andr he access kar skte hain.
// function abc(){
//     let a = 10;
// }
// console.log(a)

// BLOCK => EK BLOCK KE ANDR HE ACCESS KAR SKTE HAIN E.G IF-FOR-WHILE.
// if (2 > 1){
//     let a = 10;
    
// }
// else{
//     console.log("false")
// }
// console.log(a)


// TEMPORAL DEAD ZONE => WOH AREA HOTA HE  JIS ME JS KO PTA HOTA HE KE VARIABLE 
// EXIST KRTA HE BUT APKO VALUE NHI DE SKTA.

// console.log(a)
// const a = 10;


// hoisting => EK VARIABLE KO JAB HUM JA ME BANATE HAIN TO WOH DO HISSON ME TOOT 
// JAATA HE AUR USKA DELARATION PART UPAR CHALA JAATA HE AUR INITIALIZATION PART NEECHE REH JAATA HE.

// var a;
// console.log(a)
// a = 20;

// var x;
// console.log(x)
// x = 20;

// x = 20;
// console.log(x)
// var x;


// practice questions 
// console.log(a)
// var a = 10;

// console.log(b)
// let b = 10;


//  variables

const name = 'Shafqat Ullah';
const city = "Pakistan";
let  age = "20";
var address = "UOP"
console.table([name , city , age , address])