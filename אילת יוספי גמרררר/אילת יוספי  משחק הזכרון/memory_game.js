const users = JSON.parse(localStorage.getItem('Memder'));
const username = localStorage.getItem('m.name');
let cardValues = [];
let cardElements = [];
let firstCard, secondCard;
let lockBoard = false;
let gameFinished = false;
let countdownInterval; 
const applauseSound = new Audio('../c.mp3');
function playerWins() {
    console.log("השחקן ניצח!");
    applauseSound.play().catch(function(error) {
        console.error("שגיאה בהפעלת הסאונד:", error);
    });
}
function collectPoints(points) {


    const username = localStorage.getItem('currentUser'); 
    const password=localStorage.getItem('currentPassword');
    const i=localStorage.getItem('currenti');
    if (username) {
        updatePoints(username,password, points,i);
        
    } else {
        alert("אתה צריך להתחבר לפני שתוכל לצבור נקודות.");
    }
}

function updatePoints(username, password, pointsToAdd,i) {
    const users = JSON.parse(localStorage.getItem('userss'));
    if (users && users[username] && users[username][i].password === password) {
        users[username][i].points +=  pointsToAdd; 
        alert(`נקודות נוספו! אתה עכשיו עם ${users[username][i].points} נקודות.`);
        localStorage.setItem('userss', JSON.stringify(users)); 
    } else {
        alert("שם משתמש או סיסמה שגויים."); 
    }
}
const r=0;
document.getElementById('startGame').addEventListener('click', startGame);

function startGame() {
    const pairs = document.getElementById('pairs').value;
    cardValues = createCardValues(pairs);
    createBoard(cardValues);
    gameFinished = false; 
    resetCountdown(); 
}

function createCardValues(pairs) {
    const colors = Array.from({ length: pairs }, (_, i) => `#${Math.floor(Math.random()*16777215).toString(16)}`); 
    return [...colors, ...colors].sort(() => Math.random() - 0.5);
}

function createBoard(values) {
    const gameBoard = document.getElementById('gameBoard');
    gameBoard.innerHTML = '';
    values.forEach(value => {
        const card = document.createElement('div');
        card.classList.add('card');
        card.innerHTML = `
            <div class="back">❓</div>
            <div class="front" style="background-color: ${value};"></div> `;
        card.addEventListener('click', () => flipCard(card, value));
        gameBoard.appendChild(card);
        cardElements.push(card);
    });
}

function flipCard(card, value) {
    if (lockBoard || card === firstCard) return;
    
    card.classList.add('flipped');
    
    if (!firstCard) {
        firstCard = card;
        return;
    }
    
    secondCard = card;
    checkForMatch();
}

function checkForMatch() {
    lockBoard = true;
    const isMatch = firstCard.querySelector('.front').style.backgroundColor === secondCard.querySelector('.front').style.backgroundColor;

    if (isMatch) {
        firstCard.removeEventListener('click', flipCard);
        secondCard.removeEventListener('click', flipCard);
        firstCard.style.pointerEvents = 'none';
        secondCard.style.pointerEvents = 'none';
        
        firstCard.style.opacity = '0.2'; 
        secondCard.style.opacity = '0.2'; 
        
        resetBoard();

        if (cardElements.every(card => card.style.opacity === '0.2')) {
            gameFinished = true; 
            clearInterval(countdownInterval); 
            const score = cardValues.length / 2 * 10; 
            if (!localStorage.r) {
                localStorage.r = 0;
            }
            playerWins();
            if (score > Number(localStorage.r)) {
                localStorage.r = score;
            }
            setTimeout(() => {
                alert(`השיא במשחק זה הוא ${localStorage.r}
                השגתם במשחק זה ${score} נקודות   🙌🙌🏻🙌🏼🙌🏽🙌🏾🙌🏿 כל הכבוד, סיימתם את המשחק בהצלחה!`);},500);
                collectPoints( score) 
        }
    }
     else {
        setTimeout(() => {
            firstCard.classList.remove('flipped');
            secondCard.classList.remove('flipped');
            resetBoard();
        }, 1000);
    }
}
document.getElementById('reset-button').addEventListener('click', function() {
    // איפוס פרטי המשתמש
    localStorage.removeItem('currentUser'); 
    localStorage.removeItem('currentPassword'); 
    localStorage.removeItem('currenti'); 
        window.location.href = '../home.html';
  });





function resetBoard() {
    [firstCard, secondCard] = [null, null];
    lockBoard = false;
}

function resetCountdown() {
    clearInterval(countdownInterval); 
    let timeInput = document.getElementById("pairs").value *5;
    let countdownDisplay = document.getElementById("countdown");
    let timeLeft = parseInt(timeInput);

    countdownDisplay.innerText = timeLeft;

    countdownInterval = setInterval(function() {
        timeLeft--;
        countdownDisplay.innerText = timeLeft;

        if (timeLeft <= 0) {
            clearInterval(countdownInterval);
            if (!gameFinished) { 
                alert("GAME OVER");
                alert("התחל משחק נוסף, אולי בו תצליח לנצח");
            }
        }
    }, 1000);
}