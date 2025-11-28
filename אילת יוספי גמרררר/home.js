
document.addEventListener('DOMContentLoaded', () => {
    createForm();
});

function createForm() {
    const formContainer = document.getElementById('form-container');
    
    const formHtml = `
        <h2>התחבר למשחק</h2>
        <input type="text" id="username" placeholder="שם משתמש" required>
        <input type="password" id="password" placeholder="סיסמה" required>
        <input type="password" id="confirm-password" placeholder="אימות סיסמה" required>
       <button id="submit-btn" type="submit">שלח</button>
    `;
    
    formContainer.innerHTML = formHtml;
    document.getElementById('submit-btn').addEventListener('click', handleSubmit);
}
 

function handleSubmit() {
    const username = document.getElementById('username').value;
    localStorage.setItem('currentUser', username);
    const password = document.getElementById('password').value;
    localStorage.setItem('currentPassword', password);
    const confirmPassword = document.getElementById('confirm-password').value;

    if (password !== confirmPassword) {
        alert("הכנס שנית את הסיסמא, סיסמאות אינן תואמות!");
        return;
        
    }

    const users = JSON.parse(localStorage.getItem('userss')) || {};
    if(!username||!password){
         alert("הכנס את כל הפרטים");
        return;
    }
    if (!users[username]) {
        // משתמש חדש
        users[username] = [{ password, points: 0 }];
        localStorage.setItem('userss', JSON.stringify(users));
        localStorage.setItem('currenti', 0);
        alert(`ברוכים הבאים, משתמש חדש! מספר הנקודות שלך כרגע הוא: 0`);
        window.location.href = 'index.html';
    } else {
        // משתמש קיים
        let userFound = false;
        const userList = users[username];
        
        for (let i = 0; i < userList.length; i++) {
            if (userList[i].password === password) {
                userFound = true;
                localStorage.setItem('currenti', i); 
                alert(`ברוכים הבאים, אתה משתמש מוכר למערכת! מספר הנקודות שלך הוא: ${userList[i].points}`);
                window.location.href = 'index.html';
                break;
            }
        }
        
        if (!userFound) {
            //   משתמש החדש
            userList.push({ password, points: 0 });
            localStorage.setItem('userss', JSON.stringify(users));
            localStorage.setItem('currenti', 0);
            alert(`ברוכים הבאים, משתמש חדש! מספר הנקודות שלך כרגע הוא: 0`);
            window.location.href = 'index.html';
        }
    }
}




























