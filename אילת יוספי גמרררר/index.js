document.addEventListener("DOMContentLoaded", function() {
    const container = document.createElement("div");
    container.className = "container";

    const header = document.createElement("header");
    header.className = "item";
    const title = document.createElement("h1");
    title.innerText = "😝אתר המשחקים המגניב ביותר😄";
    header.appendChild(title);
    container.appendChild(header);

    const container2 = document.createElement("div");
    container2.className = "container2";

    const article1 = createArticleWithLink("משחק צייר", "בוחרים צבע ומתחילים לציר בלחיצה אחת הלוח יתחיל להיצבע ובליחצה נוספת תיעצר הצביעה בהצלחה!",   "../אילת יוספי גמרררר/אילת יוספי צבעים/color.html");
    const article2 = createArticleWithLink("משחק בול פגיעה", "במשחק קימת רמה למתחילים ולמתקדמים. היכנס לבדוק", "../אילת יוספי גמרררר/אילת יוספי בול פגיעה/enter.html");
    const article3 = createArticleWithLink("משחק הזיכרון", "בוחרים בכמה זוגות כרטיסים תרצו להשתמש ומכניסים את המספר מתחילים לנחש במהירות היזהרו הזמן מוגבל", "../אילת יוספי גמרררר/אילת יוספי  משחק הזכרון/memory_game.html");
    const article4 = createArticleWithLink("משחק איקס עיגול ", "משחק זה מיועד לשתי שחקנים שחקו בהנאה", "../אילת יוספי גמרררר/אילת יוספי משחק איקס עיגול/x.o.html");
    const article5 = createArticleWithLink("שיטה עיוורת", "במשחק זה תנסו לכתוב כפי המופיע מעל תיבת הכתיבה היזהרו לא לטעות",  "../אילת יוספי גמרררר/שיטה עיורת אילת יוספי/s.html");

    container2.appendChild(article1);
    container2.appendChild(article2);
    container2.appendChild(article3);
    container2.appendChild(article4);
    container2.appendChild(article5);
    container.appendChild(container2);

    document.getElementById("content").appendChild(container);
});

function createArticleWithLink(title, description, link) {
    const article = document.createElement("div");
    article.className = "arti1";
    const linkElement = document.createElement("a");
    linkElement.href = link; 
    linkElement.innerText = title;

    const descElement = document.createElement("p");
    descElement.innerText = description;

    article.appendChild(linkElement);
    article.appendChild(descElement);

    return article;
}
window.onload = function() {
    const title = document.querySelector('h1');
    title.classList.add('show');
};
document.getElementById('reset-button').addEventListener('click', function() {
    // איפוס פרטי המשתמש
    localStorage.removeItem('currentUser'); 
    localStorage.removeItem('currentPassword'); 
    localStorage.removeItem('currenti'); 
        window.location.href = 'home.html';
  });
 