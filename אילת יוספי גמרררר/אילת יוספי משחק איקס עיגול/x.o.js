var  arr= {};
const applauseSound = new Audio('../c.mp3');
function playerWins() {
    console.log("השחקן ניצח!");
    applauseSound.play().catch(function(error) {
        console.error("שגיאה בהפעלת הסאונד:", error);
    });
}
let cnt=0;
let t='o';
let c1=0,c2=0;
 function count1(index){
        if(arr[index]!=1&&arr[index]!=2){
            cnt++;
            let r=document.getElementById(`w${index}`);
         if(cnt%2==0){    
             arr[index]=2;
             t='o'
            } 
       else  
       {
        arr[index]=1;
         t='x'
      }   
       r.innerHTML=t;
    }     
        check();
}
function check(){
    
    for (let j = 1; j < 4; j++){
        if( arr[j]==arr[j+3]&&arr[j]==arr[j+6]&&arr[j]>0){
            playerWins();
            alert(`שחקן מספר ${arr[j]}ניצח`)
             point(arr[j])
         restart();
         return;
     }
         
     }
     
    if( (arr[1]==arr[5]&&arr[5]==arr[9]||arr[3]==arr[5]&&arr[5]==arr[7])&&arr[5]>0){
        playerWins();
        alert(`שחקן מספר ${arr[5]}ניצח`)
        point(arr[5])
        restart();  
        return;
    }
        
     for (let i = 1; i < 8; i+=3) {
        if(arr[i]==arr[i+1]&&arr[i]==arr[i+2]&&arr[i]>0)
        {playerWins();
            alert(`שחקן מספר ${arr[i]}ניצח`)
            point(arr[i])
            restart();
            return;
        }     
    }
    if(cnt==9){
        cnt=0;
        restart();
        alert("😢😢המשחק נגמר ללא מנצחים");
    }
    
}
function restart(){
    let c;
    cnt=0
    for(let i=1 ;i<10;i++){
        c =document.getElementById(`w${i}`);
        c.innerHTML=''
        arr[i]=0;
    }
    t='o'
}
let u;
function point(i)
{
        u=document.getElementById(`p${i}`);
        u.innerHTML+='*'; 
        if(i==1)
            c1++;
        if(i==2)
            c2++;
        if(c1==3||c2==3){
            c1=0;
            c2=0;
            document.getElementById("p1").innerHTML="שחקן מספר 1"
            document.getElementById("p2").innerHTML="שחקן מספר 2"
            alert(`שחקן מספר${i}ניצח סופיתתתתת🎉🎊🪗🪘`) 
            
     }
        
        
}
document.getElementById('reset-button').addEventListener('click', function() {
    // איפוס פרטי המשתמש
    localStorage.removeItem('currentUser'); 
    localStorage.removeItem('currentPassword'); 
    localStorage.removeItem('currenti'); 
        window.location.href = '../home.html';
  });