let humanScore = 0 
let computerScore = 0

function getComputerChoice(){
    const randomnum =  Math.floor(Math.random()*3)

    switch (randomnum) {
        case 0:
            return "剪刀"
            break;
        case 1:
            return "石頭"
        case 2:
            return "布"      
    }
}
function handleClick(humanChoice) {
    const computerChoice = getComputerChoice()
    const result = playRound(humanChoice , computerChoice)
    if(result ==="humanWin"){
        humanScore++
    }else if(result === "computerWin"){
        computerScore++
    }
    resultDiv.textContent = (`你出了${humanChoice} ,電腦出了 ${computerChoice} , 結果 ${result}`)
    scoreDiv.textContent = `你的分數 :${humanScore} | 電腦分數 :${computerScore}`
    if(humanScore ===5 || computerScore ===5){
        winnerDiv.textContent = humanScore===5?"你贏了" :"電腦贏了"
        allBtn.forEach(x => x.disabled = true)
    }
}
const resultDiv = document.querySelector('#result')
const scoreDiv = document.querySelector('#score')
const winnerDiv = document.querySelector('#winnerMessage')


const allBtn = document.querySelectorAll('button')
const sci = document.querySelector('#btnScissors')
const stone = document.querySelector('#btnStone')
const paper = document.querySelector('#btnPaper')

sci.addEventListener('click' , () =>handleClick("剪刀") )
stone.addEventListener('click' , () =>handleClick("石頭") )
paper.addEventListener('click' , () =>handleClick("布") )


    

function playRound(humanChoice ,computerChoice) {
    if(humanChoice === computerChoice){
        return "fair"
    }
    if(humanChoice === "剪刀" && computerChoice ==="布"){
        return "humanWin"
    }else if(humanChoice ==="石頭" && computerChoice ==="剪刀"){
        return "humanWin"
    }else if(humanChoice === "布" && computerChoice === "石頭"){
        return "humanWin"
    }else{
        return "computerWin"
    }
}


