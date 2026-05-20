let boxes = document.querySelectorAll(".button");
let resetBtn = document.querySelector("#Resetbtn");
let newGameBtn = document.querySelector("#newbtn");
let msgContainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");
let turnO = true;
let vsAI = false;

let pvpBtn = document.querySelector("#pvpBtn");
let aiBtn = document.querySelector("#aiBtn");

const winPatterns = [
    [0, 1, 2],
    [0, 3, 6],
    [0, 4, 8],
    [1, 4, 7],
    [2, 5, 8],
    [2, 4, 6],
    [3, 4, 5],
    [6, 7, 8],
];

const resetGame = () => {
    turnO = true;
    enableBoxes();
    msgContainer.classList.add("hide");
};
pvpBtn.addEventListener("click", () => {
    vsAI = false;
    resetGame();
});

aiBtn.addEventListener("click", () => {
    vsAI = true;
    resetGame();
});
boxes.forEach((button, index) => {
    button.addEventListener("click", () => {

        if (button.innerText !== "") return;

        if (turnO) {
            button.innerText = "O";
            turnO = false;
        } else {
            
            if (!vsAI) {
                button.innerText = "X";
                turnO = true;
            }
        }

        button.disabled = true;
        checkWinner();


        if (vsAI && !turnO) {
            setTimeout(aiMove, 500);
        }
    });
});
const disableBoxes = () => {
    for (let button of boxes) {
        button.disabled = true;
    }
}
const enableBoxes = () => {
    for (let button of boxes) {
        button.disabled = false;
        button.innerText = "";
        button.style.background = "";
    }
}
const showWinner = (winner) => {
    msg.innerText = `Congratulations, Winner is ${winner}`;
    msgContainer.classList.remove("hide");
     boxes.forEach(button => {
        button.style.background = "rgba(0,0,0,0.3)";
    });
    disableBoxes();
}
const checkWinner = () => {
    
    for (let pattern of winPatterns) {
        let pos1Val = boxes[pattern[0]].innerText;
        let pos2Val = boxes[pattern[1]].innerText;
        let pos3Val = boxes[pattern[2]].innerText;
        if (pos1Val != "" && pos2Val != "" && pos3Val != "") {
            if (pos1Val === pos2Val && pos2Val === pos3Val) {
                console.log("winner", pos1Val);

                showWinner(pos1Val);
            }
        }

    }
};
const aiMove = () => {
    let emptyBoxes = [];

    boxes.forEach((btn, index) => {
        if (btn.innerText === "") {
            emptyBoxes.push(index);
        }
    });

    if (emptyBoxes.length === 0) return;

    let randomIndex = emptyBoxes[Math.floor(Math.random() * emptyBoxes.length)];
    boxes[randomIndex].innerText = "X";
    boxes[randomIndex].disabled = true;

    turnO = true;
    checkWinner();
};
newGameBtn.addEventListener("click", resetGame);
resetBtn.addEventListener("click", resetGame);
