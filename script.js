// ======================================================
// NAVIGATION ENTRE LES PAGES
// ======================================================

const nextBtn = document.getElementById("nextBtn");
const questionBtn = document.getElementById("questionBtn");

const hero = document.querySelector(".hero");
const page2 = document.querySelector(".page2");
const page3 = document.querySelector(".page3");
const success = document.querySelector(".success");


// Fonction pour changer de page

function changePage(current, next){

    current.classList.add("hidden");

    setTimeout(()=>{

        current.style.display="none";

        next.classList.remove("hidden");

    },700);

}


// Bouton continuer

nextBtn.addEventListener("click",()=>{

    changePage(hero,page2);

});


// Bouton découvrir

questionBtn.addEventListener("click",()=>{

    changePage(page2,page3);

});



// ======================================================
// BOUTON NON QUI S'ECHAPPE 😂
// ======================================================


const noBtn = document.getElementById("no");


noBtn.addEventListener("mouseover",()=>{


    const maxX = window.innerWidth - noBtn.offsetWidth - 50;

    const maxY = window.innerHeight - noBtn.offsetHeight - 50;


    const randomX = Math.random()*maxX;

    const randomY = Math.random()*maxY;


    noBtn.style.position="fixed";


    noBtn.style.left=randomX+"px";

    noBtn.style.top=randomY+"px";


});


// Sur téléphone

noBtn.addEventListener("touchstart",()=>{


    const randomX = Math.random()*250;

    const randomY = Math.random()*400;


    noBtn.style.transform=
    `translate(${randomX}px,${randomY}px)`;


});



// ======================================================
// BOUTON OUI ❤️
// ======================================================


const yesBtn=document.getElementById("yes");


yesBtn.addEventListener("click",()=>{


    changePage(page3,success);


    startHearts();


});
// ======================================================
// PLUIE DE COEURS ❤️
// ======================================================


function createHeart(){


    const heart = document.createElement("div");


    heart.className="heart";


    heart.innerHTML="❤";


    // Position aléatoire

    heart.style.left =
    Math.random()*100 + "vw";


    heart.style.bottom =
    "-20px";


    // Taille aléatoire

    const size =
    Math.random()*25 + 10;


    heart.style.fontSize =
    size+"px";


    // Durée aléatoire

    heart.style.animationDuration =
    (Math.random()*3+3)+"s";


    document.body.appendChild(heart);



    // Suppression automatique

    setTimeout(()=>{

        heart.remove();

    },6000);


}



// Lancer les coeurs

function startHearts(){


    setInterval(()=>{

        createHeart();

    },200);


}



// ======================================================
// CONFETTIS 🎉
// ======================================================


function createConfetti(){


    const confetti =
    document.createElement("div");


    confetti.style.position="fixed";


    confetti.style.width="12px";

    confetti.style.height="12px";


    confetti.style.left =
    Math.random()*100+"vw";


    confetti.style.top="-20px";


    confetti.style.background =
    randomColor();


    confetti.style.zIndex="9999";


    confetti.style.borderRadius="50%";


    confetti.style.transition=
    "transform 3s linear, opacity 3s";


    document.body.appendChild(confetti);



    setTimeout(()=>{


        confetti.style.transform =
        `translateY(110vh) rotate(720deg)`;


        confetti.style.opacity="0";


    },50);



    setTimeout(()=>{

        confetti.remove();

    },3500);


}



// Couleurs confettis

function randomColor(){


    const colors=[

        "#ff4d94",

        "#ff8cc8",

        "#ffffff",

        "#f9a8d4",

        "#c084fc"

    ];


    return colors[
        Math.floor(Math.random()*colors.length)
    ];

}



// Démarrage confettis

function startConfetti(){


    for(let i=0;i<120;i++){


        setTimeout(()=>{

            createConfetti();

        },i*15);


    }

}



// ======================================================
// MODIFICATION DU BOUTON OUI
// ======================================================


yesBtn.addEventListener("click",()=>{


    startConfetti();


});



// ======================================================
// MUSIQUE (OPTIONNELLE) 🎵
// ======================================================


// Ajoute dans ton HTML :
// <audio id="music" src="audio/music.mp3"></audio>


const music =
document.getElementById("music");



if(music){


    document.body.addEventListener("click",()=>{


        music.play();


    },{once:true});


}



// ======================================================
// MESSAGE CONSOLE 😎
// ======================================================


console.log(

"❤️ Projet Stargal chargé avec succès ❤️"

);