let boxes = document.querySelectorAll(".box");
let resetbutton = document.querySelector("#reset-button");
let newGamebutton = document.querySelector("#new-button");
let msgcontainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");
let turnIndicator = document.querySelector("#turn");

let turnO = true; //playerO, playerX
let gameOver = false;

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

const updateTurnIndicator = () => {
    turnIndicator.innerText = turnO ? "O plays next" : "X plays next";
    turnIndicator.className = turnO ? "turn turn-o" : "turn turn-x";
};

const resetGame = () => {
    turnO = true;
    gameOver = false;
    enableBoxes();
    msgcontainer.classList.add("hide");
    updateTurnIndicator();
};

boxes.forEach((box) => {
    box.addEventListener("click", () => {
        if (gameOver || box.innerText !== "") return;

        if (turnO) {
            box.innerHTML = '<span class="mark-o">O</span>';
            turnO = false;
        } else {
            box.innerHTML = '<span class="mark-x">X</span>';
            turnO = true;
        }
        box.disabled = true;

        updateTurnIndicator();
        checkWinner();
    });
});

const disableBoxes = () => {
    for (let box of boxes) {
        box.disabled = true;
    }
};

const enableBoxes = () => {
    for (let box of boxes) {
        box.disabled = false;
        box.innerHTML = "";
        box.classList.remove("win");
    }
};

const showWinner = (winner, pattern) => {
    gameOver = true;
    msg.innerText = `🏆 ${winner} wins!`;
    msgcontainer.classList.remove("hide");
    pattern.forEach((i) => boxes[i].classList.add("win"));
    disableBoxes();
};

const showDraw = () => {
    gameOver = true;
    msg.innerText = "It's a draw!";
    msgcontainer.classList.remove("hide");
    disableBoxes();
};

const checkWinner = () => {
    for (let pattern of winPatterns) {
        let pos1Val = boxes[pattern[0]].innerText;
        let pos2Val = boxes[pattern[1]].innerText;
        let pos3Val = boxes[pattern[2]].innerText;

        if (pos1Val !== "" && pos1Val === pos2Val && pos2Val === pos3Val) {
            showWinner(pos1Val, pattern);
            return;
        }
    }

    if ([...boxes].every((box) => box.innerText !== "")) {
        showDraw();
    }
};

newGamebutton.addEventListener("click", resetGame);
resetbutton.addEventListener("click", resetGame);

updateTurnIndicator();
