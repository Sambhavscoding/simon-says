let userSeq=[];
let gameSeq=[];
let color=["red", "green", "blue", "yellow"];
let highscore=0;

let started=false;
let level=0;
let lvl= document.querySelector("p");
let button= document.querySelector(".boxes div");

document.addEventListener("keypress", function(){
    if(started==false){
        console.log("Game has started");
        started=true;

        levelUp();
    }
})

function btnFlash(btn){
 btn.classList.add("flash");
 setTimeout(function(){
    btn.classList.remove("flash");
 }, 250);
}

function userflash(btn){
    btn.classList.add("userflash");
    setTimeout(function(){
        btn.classList.remove("userflash");
    }, 250);
}

function levelUp(){
    userSeq=[];
    level ++;
    lvl.innerText=`Level ${level}`;

    let randno= Math.floor(Math.random()*3);
    let randcol= color[randno];
    let randbtn= document.querySelector(`.${randcol}`);
    gameSeq.push(randcol);
    btnFlash(randbtn);
}

function checkAns(idx){
    if(userSeq[idx]===gameSeq[idx]){
        if(userSeq.length== gameSeq.length){
           setTimeout(levelUp, 1000);
        }
    }
    else{
        if(level>highscore){
            highscore=level;
        }
        lvl.innerHTML=`Game Over! <b>Your score was ${level}<b> <br> Your highscore is ${highscore}<br> Press any key to start again`;
        document.querySelector("body").style.backgroundColor="red";
        setTimeout(function(){
            document.querySelector("body").style.backgroundColor="white";
        },150);
        reset();
    }
}

function btnPress(){
    userflash(this);

    userCol= this.getAttribute("id");
    userSeq.push(userCol);

    checkAns(userSeq.length-1);
}

let allBtns= document.querySelectorAll(".boxes div");
for(btn of allBtns){
    btn.addEventListener("click", btnPress);
}

function reset(){
    started=false;
    gameSeq=[];
    userSeq=[];
    level=0;
}