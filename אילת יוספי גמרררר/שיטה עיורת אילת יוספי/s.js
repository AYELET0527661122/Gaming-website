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
const texts = ["אל תיתן לאף אחד זכות להמטיר גשם על החלומות שלך","לפעמים אתה מנצח לפעמים אתה לומד","לא משנה כמה חיים יש בימיך משנה כמה ימים יש בחייך","תלמד מאתמול תחייה את היום ותקווה למחר", "כישלון יכול להיחשב כהצלחה אם לומדים ממנו", "לצחוק זה בריאות לכעוס זה בחירה לסלוח זה גדולה ולאהוב זה מתנה"];
let currentTextIndex = 0;
let currentText = texts[currentTextIndex];
let correctCount = 0;
let incorrectCount = 0;
document.getElementById("textToType").innerText = currentText;
document.getElementById("userInput").addEventListener("input", (event) => {
    const userInput = event.target.value;
    const result = document.getElementById("results");
    result.innerHTML = ""; 
    correctCount = 0;
    incorrectCount = 0;
    for (let i = 0; i < userInput.length; i++) {
        const char = userInput[i];
        const span = document.createElement("span");
        if (char === currentText[i]) {
            span.className = "correct";
            span.innerText = char;
            correctCount++;
        } else {
            span.className = "incorrect";
            span.innerText = char;
            incorrectCount++;
        }
        result.appendChild(span);
    }
    if (userInput.length === currentText.length) {
        const percentage = (correctCount / currentText.length) * 100;
        const p=Math.floor(percentage);
        if(percentage.toFixed(2)>95)
                  playerWins();
                  collectPoints(p);
        alert(`תווים נכונים: ${correctCount}, תווים שגויים: ${incorrectCount}, אחוז נכונים: ${percentage.toFixed(2)}%`);
        
        currentTextIndex = (currentTextIndex + 1) % texts.length; 
        currentText = texts[currentTextIndex];
        document.getElementById("textToType").innerText = currentText;
        event.target.value = ""; 
        result.innerHTML = ""; 
    }
});
document.getElementById('reset-button').addEventListener('click', function() {
    // איפוס פרטי המשתמש
    localStorage.removeItem('currentUser'); 
    localStorage.removeItem('currentPassword'); 
    localStorage.removeItem('currenti'); 
        window.location.href = '../home.html';
  });
