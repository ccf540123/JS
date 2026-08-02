
const prompt = require('prompt-sync')()
const n = Number(prompt('請輸入一個數字'))
// console.log(n)
for(let i = 1 ; i <= n ;i++){
    if(i%3 == 0 && i%5 ==0 ){
        console.log("FizzBuzz")
    }else if(i%3 == 0){
        console.log("Fizz")
    }else if(i%5 == 0){
        console.log("buzz")
    }else{
        console.log(i)
    }
}