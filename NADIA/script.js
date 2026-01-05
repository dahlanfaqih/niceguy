console.log("JS jalan");

// --- Music ---
const bgMusic = document.getElementById("bg-music");
bgMusic.volume = 0.5;
bgMusic.play().catch(()=>console.log("Autoplay diblokir"));

const musicBtn = document.getElementById("music-toggle");
musicBtn.addEventListener("click", ()=>{
  if(bgMusic.paused){
    bgMusic.play();
    musicBtn.textContent="Pause Music ⏸️";
  } else {
    bgMusic.pause();
    musicBtn.textContent="Play Music 🎵";
  }
});

// --- Fade Helpers ---
function fadeOut(el, callback){
  el.style.transition = "opacity 0.8s";
  el.style.opacity = 0;
  setTimeout(()=>{el.style.display="none"; if(callback)callback();},800);
}
function fadeIn(el, callback){
  el.style.display = "block";
  el.style.opacity = 0;
  setTimeout(()=>{el.style.opacity=1; if(callback)callback && callback();},50);
}

// --- LOVE PIN ---
const pinSubmit = document.getElementById("pin-submit");
const pinInput = document.getElementById("pin-input");
pinSubmit.addEventListener("click", ()=>{
  if(pinInput.value==="2701"){
    fadeOut(document.getElementById("love-pin-overlay"), ()=>{
      const mini = document.getElementById("mini-game-section");
      mini.style.display="block";
      fadeIn(mini, ()=> bgMusic.play());
      document.body.classList.remove("locked");
    });
  } else {
    document.getElementById("pin-feedback").textContent="PIN salah 😆 coba lagi!";
  }
});

// --- Mini Game Unlock ---
document.getElementById("start-mini-game").addEventListener("click", ()=>{
  fadeOut(document.getElementById("mini-game-section"), ()=>{
    const matching = document.getElementById("matching-game");
    matching.style.display="block";
    fadeIn(matching, ()=>{
      startMatchingGame();
    });
  });
});

// --- Matching Card Game ---
const emojis=["💖","💖","😆","😆","😍","😍","🥰","🥰","😘","😘","💌","💌","🌸","🌸","✨","✨"];
function startMatchingGame(){
  const board=document.getElementById("game-board");
  let first=null, second=null, lock=false;
  board.innerHTML="";
  let shuffled=[...emojis].sort(()=>Math.random()-0.5);
  shuffled.forEach(e=>{
    const card=document.createElement("div");
    card.className="card";
    const front=document.createElement("div"); front.className="front"; front.textContent="";
    const back=document.createElement("div"); back.className="back"; back.textContent=e;
    card.appendChild(front); card.appendChild(back);
    card.addEventListener("click", ()=>{
      if(lock || card.classList.contains("found") || card===first) return;
      card.classList.add("flipped");
      if(!first) first=card;
      else {
        second=card;
        if(first.querySelector(".back").textContent===second.querySelector(".back").textContent){
          first.classList.add("found"); second.classList.add("found");
          first=null; second=null;
          if(document.querySelectorAll(".found").length===16){
            setTimeout(()=>{
              fadeOut(document.getElementById("matching-game"), ()=>{
                const nextSlide=document.getElementById("love-reason");
                fadeIn(nextSlide);
              });
            },800);
          }
        } else {
          lock=true;
          setTimeout(()=>{
            first.classList.remove("flipped");
            second.classList.remove("flipped");
            first=null; second=null; lock=false;
          },700);
        }
      }
    });
    board.appendChild(card);
  });
}

// --- Next Buttons ---
document.querySelectorAll(".next-btn").forEach(btn=>{
  btn.addEventListener("click", ()=>{
    const parent = btn.parentElement;
    const next = parent.nextElementSibling;
    if(next){
      fadeOut(parent, ()=>{
        fadeIn(next);
      });
    }
  });
});

/// --- Love Explosion + WA ---
const loveClick = document.getElementById("love-click");
loveClick.addEventListener("click", () => {
  // Hujan cinta & huruf N A D I A
  const words=["💖","💌"];
  const letters=["N","A","D","I","A"];
  for(let i=0;i<40;i++){
    const span=document.createElement("span");
    if(i%8===0 && letters.length) span.textContent=letters.shift();
    else span.textContent=words[Math.floor(Math.random()*words.length)];
    span.style.position="absolute";
    span.style.left=Math.random()*(window.innerWidth-50)+"px";
    span.style.top=loveClick.offsetTop+"px";
    span.style.fontSize=25+Math.random()*25+"px";
    span.style.fontWeight="bold";
    span.style.color="#ff69b4";
    span.style.transition="transform 3s ease-out, opacity 3s";
    document.body.appendChild(span);
    setTimeout(()=>{
      const rotate=Math.random()*720;
      const translateX=(Math.random()-0.5)*200;
      span.style.transform=`translate(${translateX}px,-600px) rotate(${rotate}deg)`;
      span.style.opacity=0;
    },50);
    setTimeout(()=>span.remove(),3200);
  }// Love click sparkle tambahan
loveClick.addEventListener("click", ()=>{
  for(let i=0;i<10;i++){
    const sparkle=document.createElement("span");
    sparkle.textContent="✨";
    sparkle.style.position="absolute";
    sparkle.style.left=loveClick.offsetLeft + Math.random()*100 + "px";
    sparkle.style.top=loveClick.offsetTop + Math.random()*50 + "px";
    sparkle.style.fontSize=10+Math.random()*15+"px";
    sparkle.style.opacity=0.8;
    sparkle.style.color="#fff0f5";
    sparkle.style.transition="transform 1.5s ease-out, opacity 1.5s";
    document.body.appendChild(sparkle);
    setTimeout(()=>{
      sparkle.style.transform=`translateY(-100px) rotate(${Math.random()*360}deg)`;
      sparkle.style.opacity=0;
    },50);
    setTimeout(()=>sparkle.remove(),1600);
  }
});


  // Buka WhatsApp setelah hujan cinta selesai (3 detik)
  setTimeout(() => {
    const waNumber = "62895386496496"; // format internasional tanpa +
    const waText = encodeURIComponent("terimakasih ya, sudah selalu ada");
    window.open(`https://wa.me/${waNumber}?text=${waText}`, "_blank");
  }, 3000);
});

// --- Floating photos lebih dreamy & melayang perlahan ---
const container=document.getElementById("floating-photos");
const images = [
  "images/pic1.jpeg",
  "images/pic2.jpeg",
  "images/pic3.jpeg",
  "images/pic4.jpeg",
  "images/pic5.jpeg",
  "images/pic6.jpeg",
  "images/pic7.jpeg"
];

for(let i=0;i<50;i++){
  const el=document.createElement("div");
  el.className="floating-photo";
  el.style.backgroundImage=`url(${images[Math.floor(Math.random()*images.length)]})`;
  el.style.top=Math.random()*100+"%";
  el.style.left=Math.random()*100+"%";
  const size = 50+Math.random()*50;
  el.style.width = `${size}px`;
  el.style.height = `${size}px`;
  el.style.animationDuration = `${10 + Math.random()*10}s`; // lebih lambat
  el.style.opacity = 0.25 + Math.random()*0.25; // tetap ringan
  el.style.filter = "drop-shadow(0 0 8px rgba(255,182,193,0.5))";
  container.appendChild(el);
}

// Floating photos ikut scroll tapi lebih subtle
window.addEventListener("scroll",()=>{
  container.style.transform=`translateY(${window.scrollY*0.1}px)`; 
});

// --- Background random dari pic1–pic7 ---
const bgImages = [
  "images/pic1.jpeg",
  "images/pic2.jpeg",
  "images/pic3.jpeg",
  "images/pic4.jpeg",
  "images/pic5.jpeg",
  "images/pic6.jpeg",
  "images/pic7.jpeg"
];

function setRandomBg() {
  const bg = bgImages[Math.floor(Math.random() * bgImages.length)];
  document.body.style.setProperty('--bg-url', `url(${bg})`);
}

setRandomBg();

// === OPENING FLICKER EFFECT ===
const flicker = document.getElementById("opening-flicker");

function openingEffect() {
 const sequence = [
  { opacity: 0, delay: 400 },  // hidup
  { opacity: 1, delay: 250 },  // mati
  { opacity: 0, delay: 350 },  // hidup
  { opacity: 1, delay: 300 },  // mati
  { opacity: 0, delay: 300 }, // hidup
  { opacity: 1, delay: 350 },  // mati
  { opacity: 1, delay: 300 },  // mati
  { opacity: 0, delay: 300 }, // hidup
  { opacity: 1, delay: 350 },  // mati
  { opacity: 0, delay: 350 }, // hidup final
]



  let totalDelay = 0;

  sequence.forEach(step => {
    totalDelay += step.delay;
    setTimeout(() => {
      flicker.style.opacity = step.opacity;
    }, totalDelay);
  });

  // Hilang perlahan, tampilkan PIN
  setTimeout(() => {
    flicker.classList.add("hidden");
    bgMusic.volume = 0;
    bgMusic.play().catch(()=>{});
    fadeInMusic();
  }, totalDelay + 500);
}

// Musik fade in pelan-pelan (romantis)
function fadeInMusic() {
  let vol = 0;
  const interval = setInterval(() => {
    vol += 0.05;
    bgMusic.volume = Math.min(vol, 0.5);
    if (vol >= 0.5) clearInterval(interval);
  }, 200);
}

window.addEventListener("load", openingEffect);



