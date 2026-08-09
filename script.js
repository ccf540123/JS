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
}23123123
function getHumanChoice() {
    const choice = prompt("請輸入 剪刀 、 石頭 、 布")

    return choice
}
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
function playGame(round) {
   let humanScore = 0 
   let computerScore = 0 
   for(let i = 0 ; i< round ; i++){
        const humanChoice = getHumanChoice()
        const computerChoice = getComputerChoice()

        console.log(`你出了 : ${humanChoice} , 電腦出了 : ${computerChoice}`)
        
        const result = playRound(humanChoice , computerChoice)
        if(result === "humanWin"){
            humanScore++
            console.log("你贏了")
        }else if(result ==="computerWin"){
            computerScore ++
            console.log("電腦贏了")
        }else{
            console.log("平手！")
        }
   }
   console.log(`最終比分 | 你的分數 : ${humanScore} | 電腦分數 : ${computerScore}`)
}

const round = 5 

// const computerChoice  = getComputerChoice()
// console.log(computerChoice)
// const humanChoice = getHumanChoice()
// console.log(humanChoice)

// playRound(humanChoice , computerChoice )
playGame(round)