// 1. print hello world
console.log("hello world!");

// 2. add two numbers
let a = 10;
let b = 20;
let addTwoNum = a + b;
console.log('sum:',addTwoNum)

// adding two numbers using function
function sum(a,b){
    return a + b;
}

console.log(sum(10,15))

// 3. swap two numbers using a third variable
let c = 5;
let d = 10;
let temp = c ;
c = d;
d = temp;
console.log('c:',c)
console.log('d:',d)

// 4. swap two numbers without using a third variable
let x = 10;
let y = 20;
x = x + y; //30
y = x - y // 10
x = x - y // 20 
console.log('x:',x)
console.log('y:',y)

// 5. check whether a number is even or odd
function checkNum(num){
    if(num % 2 === 0){
        console.log('even')
    }else{
        console.log('odd')
    }
}
checkNum(27)

// 6. find the largest of two numbers 
function largestOfTwo(ab, cd){
    if(ab > cd){
        console.log('ab is largest')
    }else if(ab < cd){
        console.log('cd is largest')
    }else{
        console.log('both are equal')
    }
}
largestOfTwo(12,12)

// 7. find the largest of three numbers
function largestOfThree(u, v , w){
    if(u >= v && u >= w){
        console.log('u is largest')
    }else if(v >= u && v >= w){
        console.log('v is largest')
    }else{
        console.log('w is largest ')
    }
}
largestOfThree(2,8,4)

// 8. check positive , negative or zero
function checkNumber(num){
    if(num > 0){
        console.log('positive')
    }else if(num === 0){
        console.log('zero')
    }else{
        console.log('negative')
    }
}
checkNumber(-2)

// 9. check whether a year is a leap year
function leapYear(year){
    if(year % 400 === 0 ||  ( year % 4 === 0 && year % 100 !== 0)){
        console.log('leap year')
    }else{
        console.log('not a leap year')
    }
}
leapYear(2025)