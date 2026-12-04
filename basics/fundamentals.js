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

// 10. check whether a number is divisible by 5 and 11
function checkDivisibility(num){
    if(num % 5 === 0 && num%11 === 0){
        console.log('number is divisible by 5 and 11')
    }else{
        console.log('number is not divisible by 5 and 11')
    }
}
checkDivisibility(55)

// 11. print number from 1 to n
function OneToN(num){
    for(let i=1; i<num; i++){
        console.log('i',i)
    }
}
OneToN(8)

// 12. print from n to 1
function nToOne(num){
    for(let i=num; i>0; i--){
        console.log('i',i)
    }
}
nToOne(10)

// 13. print even numbers from 1 to n
function printEven(n){
    for(let i=1; i<=n; i++){
        if(i % 2 == 0){
            console.log('even',i)
        }
        else{
            console.log('odd',i)
        }
    }
}
printEven(17)

// 14. find sum of first n natural number 
function naturalSum(n){
    let sum = 0
    for(let i=1; i<=n; i++){
        if(n >0){
         sum = sum + i;
         console.log('sum',sum)
        }
    }
}
naturalSum(5)

// 15. find the sum of even numbers
function evenSum(n){
    let sum = 0
    for(let i=0; i<=n; i++){
        if(i % 2 ==0){
            sum = sum + i;
            console.log('sum of even',sum)
        }
    }
}
evenSum(4)


// 16. print multiplication table
function table(num){
    for(i=1; i<=10; i++){
        console.log(`${num} x ${i} = ${num * i}`)
    }
}
table(3)

// 17. calculate factorial of a num
function fact(num){
    let factorial = 1;
    for(let i=1; i<=num; i++){
            factorial = factorial * i;
            console.log('factorial',factorial)
    }
}
fact(5)

// 18. 