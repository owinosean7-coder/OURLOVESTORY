// LOGIN DETAILS
const USERNAME = "LOVE";
const PASSWORD = "PRINCESS";

// Pages
const pages = document.querySelectorAll(".page");

// Music
const music = document.getElementById("music");

// Login
function login(){

    const user = document.getElementById("username").value.trim();
    const pass = document.getElementById("password").value.trim();

    if(user === USERNAME && pass === PASSWORD){

        showPage(1);

        music.play().catch(()=>{});

        typeWriter();

    }else{

        document.getElementById("error").innerHTML =
        "Wrong username or password ❤️";

    }

}

// Show Pages
function showPage(number){

    pages.forEach(page=>{
        page.classList.remove("active");
    });

    document
    .getElementById("page"+number)
    .classList.add("active");

}

// Next Page
function nextPage(number){

    showPage(number);

}

// Typewriter
const text =
"Every click is another step into my heart. I made this little surprise because someone as special as you deserves something unforgettable. ❤️";

let i = 0;

function typeWriter(){

    const typing = document.getElementById("typing");

    typing.innerHTML="";

    i=0;

    const timer = setInterval(()=>{

        typing.innerHTML += text.charAt(i);

        i++;

        if(i>=text.length){

            clearInterval(timer);

        }

    },40);

}

// YES Button
function yesClicked(){

    createConfetti();

    setTimeout(()=>{

        showPage(5);

    },1500);

}

// RUNAWAY NO BUTTON
const noBtn = document.getElementById("noBtn");

noBtn.addEventListener("mouseover",()=>{

    const x=Math.random()*(window.innerWidth-150);

    const y=Math.random()*(window.innerHeight-100);

    noBtn.style.position="absolute";

    noBtn.style.left=x+"px";

    noBtn.style.top=y+"px";

});

// CONFETTI
function createConfetti(){

    for(let i=0;i<150;i++){

        let heart=document.createElement("div");

        heart.innerHTML=["❤️","💖","💕","💘","💝"][Math.floor(Math.random()*5)];

        heart.style.position="fixed";

        heart.style.left=Math.random()*100+"vw";

        heart.style.top="-50px";

        heart.style.fontSize=(20+Math.random()*25)+"px";

        heart.style.zIndex="9999";

        document.body.appendChild(heart);

        let speed=2+Math.random()*5;

        let pos=-50;

        const fall=setInterval(()=>{

            pos+=speed;

            heart.style.top=pos+"px";

            if(pos>window.innerHeight){

                clearInterval(fall);

                heart.remove();

            }

        },20);

    }

}