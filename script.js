const emojis = [
    '🍎', '🍌', '🍇', '🍓',
    '🍒', '🥝', '🍉', '🍍'
];

let cardsArray = [...emojis, ...emojis];

let firstCard = null;
let secondCard = null;
let lockBoard = false;

let score = 0;
let matchedPairs = 0;
let time = 0;
let timer;

const gameBoard = document.getElementById('gameBoard');
const scoreDisplay = document.getElementById('score');
const timerDisplay = document.getElementById('timer');
const message = document.getElementById('message');

startGame();

function startGame() {

    gameBoard.innerHTML = '';

    cardsArray.sort(() => 0.5 - Math.random());

    score = 0;
    matchedPairs = 0;
    time = 0;

    scoreDisplay.innerText = score;
    timerDisplay.innerText = time;
    message.innerText = '';

    clearInterval(timer);

    timer = setInterval(() => {
        time++;
        timerDisplay.innerText = time;
    }, 1000);

    cardsArray.forEach(symbol => {

        const card = document.createElement('div');

        card.classList.add('card');

        card.dataset.symbol = symbol;

        card.innerHTML = '?';

        card.addEventListener('click', flipCard);

        gameBoard.appendChild(card);
    });
}

function flipCard() {

    if (lockBoard) return;

    if (this.innerHTML !== '?') return;

    this.innerHTML = this.dataset.symbol;

    // Sound effect
    let flipSound = new Audio(
        'https://www.soundjay.com/buttons/sounds/button-16.mp3'
    );

    flipSound.play();

    if (!firstCard) {
        firstCard = this;
        return;
    }

    secondCard = this;

    checkMatch();
}

function checkMatch() {

    if (firstCard.dataset.symbol === secondCard.dataset.symbol) {

        score += 10;

        matchedPairs++;

        scoreDisplay.innerText = score;

        firstCard = null;
        secondCard = null;

        if (matchedPairs === emojis.length) {

            clearInterval(timer);

            message.innerText =
                `🎉 You Won in ${time} seconds!`;

            let winSound = new Audio(
                'https://www.soundjay.com/human/sounds/applause-8.mp3'
            );

            winSound.play();
        }

    } else {

        lockBoard = true;

        setTimeout(() => {

            firstCard.innerHTML = '?';
            secondCard.innerHTML = '?';

            firstCard = null;
            secondCard = null;

            lockBoard = false;

        }, 1000);
    }
}

document
    .getElementById('restartBtn')
    .addEventListener('click', () => {

        firstCard = null;
        secondCard = null;
        lockBoard = false;

        startGame();
    });