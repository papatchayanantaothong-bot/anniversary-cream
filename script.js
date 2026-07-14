


// ================= TIMELINE =================

const startBtn = document.getElementById("start-btn");

if(startBtn){

    startBtn.addEventListener("click", function(){

        document
            .getElementById("timeline")
            .scrollIntoView({
                behavior:"smooth"
            });

    });

}



// ================= COUNTER =================

const startDate = new Date("2025-12-15T00:00:00");


function updateCounter(){

    const now = new Date();

    const diff = now - startDate;


    const days = Math.floor(diff / (1000 * 60 * 60 * 24));

    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);

    const minutes = Math.floor((diff / (1000 * 60)) % 60);

    const seconds = Math.floor((diff / 1000) % 60);



    document.getElementById("days").textContent = days;

    document.getElementById("hours").textContent = hours;

    document.getElementById("minutes").textContent = minutes;

    document.getElementById("seconds").textContent = seconds;

}


updateCounter();

setInterval(updateCounter,1000);



// ================= MUSIC =================


const song = document.getElementById("song");

const playBtn = document.getElementById("playBtn");


if(song){

    song.volume = 0.2;

}



const openGift = document.getElementById("openGift");


if(openGift){

    openGift.addEventListener("click",function(){


        document
            .getElementById("intro")
            .classList.add("hideIntro");


        document
            .getElementById("website")
            .classList.add("showWebsite");



        if(song){

            song.volume = 0.2;

            song.play();

        }


        if(playBtn){

            playBtn.textContent = "⏸ Pause Music";

        }


    });

}




if(playBtn){

    playBtn.addEventListener("click",function(){


        if(song.paused){


            song.play();

            playBtn.textContent = "⏸ Pause Music";


        }else{


            song.pause();

            playBtn.textContent = "▶ Play Music";


        }


    });

}




// ================= LIGHTBOX =================


const lightbox = document.getElementById("lightbox");

const lightboxImg = document.getElementById("lightbox-img");

const closeBtn = document.querySelector(".close");



document.querySelectorAll(".polaroid img").forEach(img=>{


    img.addEventListener("click",()=>{


        lightbox.classList.add("show");

        lightboxImg.src = img.src;


    });


});



if(closeBtn){

    closeBtn.addEventListener("click",()=>{


        lightbox.classList.remove("show");


    });

}



if(lightbox){

    lightbox.addEventListener("click",(e)=>{


        if(e.target === lightbox){


            lightbox.classList.remove("show");


        }


    });

}
// ================= SCROLL ANIMATION =================

const fadeElements = document.querySelectorAll(".fade-up");


const observer = new IntersectionObserver((entries)=>{


    entries.forEach(entry=>{


        if(entry.isIntersecting){

            entry.target.classList.add("show");

        }


    });


},{

    threshold:0.2

});



fadeElements.forEach(el=>{

    observer.observe(el);

});

// ================= STARS =================

const stars = document.getElementById("stars");

if(stars){

    for(let i = 0; i < 120; i++){

        const star = document.createElement("div");

        star.className = "star";


        star.style.left = Math.random() * 100 + "%";

        star.style.top = Math.random() * 100 + "%";


        const size = Math.random() * 3 + 1;

        star.style.width = size + "px";

        star.style.height = size + "px";


        star.style.animationDelay = Math.random() * 3 + "s";


        stars.appendChild(star);

    }

}

