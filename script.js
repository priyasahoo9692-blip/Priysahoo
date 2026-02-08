let screens = document.querySelectorAll(".screen");

function showScreen(id) {
  document.querySelectorAll(".screen").forEach(s => {
    s.classList.remove("active");
  });
  document.getElementById(id).classList.add("active");
}


/* Heart click */
document.getElementById("heart").onclick = () => {

  let wrapper = document.getElementById("heartWrapper");

  // Add crack animation class
  wrapper.classList.add("crack");

  // Wait for animation, then go next screen
  setTimeout(() => {
    showScreen("screen2");
  }, 850);

};

document.getElementById("btnToQuestion").onclick = () => {
  showScreen("screen3");
};

document.getElementById("noBtn").onclick = () => {
  document.getElementById("tryAgain").innerText = "Try again 😤💗";
};

document.getElementById("yesBtn").onclick = () => {
  showScreen("screen4");
};

document.getElementById("toGifts").onclick = () => {
  showScreen("screen5");
};

/* Modal */
let modal = document.getElementById("modal");
let giftContent = document.getElementById("giftContent");

document.getElementById("closeModal").onclick = () => {
  modal.style.display = "none";
};

function openGift(num) {
  modal.style.display = "block";

  /* Gift 1 KitKat */
  if (num === 1) {
    giftContent.innerHTML = `
      <h2>🍫 KitKat Surprise</h2>

      <img src="assets/kitkat.png" width="220"><br><br>

      <button class="btn" onclick="revealKitkat()">Break the chocolate 💘</button>

      <div id="kitkatMsg"></div>

      <button class="btn" onclick="backToGifts()">Back to Gifts</button>
    `;
  }

  /* Gift 2 Teddy */
  if (num === 2) {
    giftContent.innerHTML = `
      <h2>🧸 Teddy Hug</h2>
      <img src="images/photo2.jpg" width="100%" style="border-radius:20px;"><br><br>

      <img src="assets/teddy.png" width="500"><br><br>

      <p style="font-size:18px;">
      Dev Babu, whenever you feel tired, stressed, or alone…
      I want you to close your eyes for a moment and imagine me right there with you.
      Imagine my arms around you, holding you softly, your head resting in my lap, and everything feeling calm again.
      You don’t have to carry everything by yourself. As long as I’m here, you will always have a place to rest, a place to feel loved.
      I’m so grateful for you… for your heart, your love, your presence.
      I love you, deeply, always 💖🧸
      </p>

      <button class="btn" onclick="backToGifts()">Back to Gifts</button>
    `;
  }

  /* Gift 3 Memories */
  if (num === 3) {
    giftContent.innerHTML = `
      <h2>📸 Memories Film Roll</h2>

      <div class="film-roll">
        <img src="images/photo1.jpg">
        <img src="images/photo2.jpg">
        <img src="images/photo3.jpg">
        <img src="images/photo4.jpg">
        <img src="images/photo5.jpeg">
        <img src="images/photo6.jpeg">

      </div>

      <p style="margin-top:15px;font-size:18px;">
      Our little moments… forever mine 💞
      </p>

      <button class="btn" onclick="backToGifts()">Back to Gifts</button>
    `;
  }

  /* Gift 4 Letter */
  if (num === 4) {
    giftContent.innerHTML = `
      <h2>✉️ Love Letter</h2>
      <img src="images/photo4.jpg" width="100%" style="border-radius:20px;"><br><br>

      <div class="letter-paper">
      Dev Babu… Sometimes I think love is not just a feeling, it’s something that quietly becomes a part of you, without asking, without warning. 
      I want to say sorry for the times I made you upset, for the moments when my immaturity spoke louder than my heart. 
      I’m still learning, still growing, but my love for you has always been real. 
      There’s something about you...the way you exist, the way you understand. 
      And I love the memories of us, those all-day, all-night conversations, the comfort of sharing everything, the way you hold my hand while driving, the way you kiss my forehead and kiss my hand, and care for me in the smallest ways that I never even knew I needed. 
      You made me feel something I never felt before, because sometimes love doesn’t arrive like a storm… it arrives like home. 
      I used to question myself sometimes, if I was even truly lovable, and then you came into my life and showed me more than I ever expected. 
      And I don’t love you in a small way, I love you in an endless way, the kind of love that doesn’t need perfection, only truth, only presence. 
      I know I’m not always good with words, sometimes I feel too much and still stay quiet, not because I don’t understand, but because I don’t know how to explain it properly. 
      But I want you to know this, I may not always have the answers, I may not always know how to fix things, but I will always want to be there. Even if all I can do is listen, even if all I can do is stay close, I will stay. 
      I have never loved anyone the way I love you, and I mean it. I love you, Dev Babu, more than words, more than time, always. 
      <br><br>
      With love,<br>
      Yours, Subhralu 💖
      </div>

      <button class="btn" onclick="showFinal()">Last Surprise 🌹</button>
      <button class="btn" onclick="backToGifts()">Back to Gifts</button>
    `;
  }
}

/* KitKat reveal */
function revealKitkat() {
  document.getElementById("kitkatMsg").innerHTML = `
    <br>

    <img src="images/photo1.jpg"
         width="100%"
         style="border-radius:20px; margin-top:15px; opacity:0.9;">

    <p style="font-size:18px;margin-top:18px;">
      Dev Babu, ‘Have a break, have a KitKat’…
      but my best break is always you.<br><br>

      You’re my comfort, my joy, my favorite dessert.<br><br>

      I love you so much, my dodo ke papa 💘
    </p>
  `;
}


function backToGifts() {
  modal.style.display = "none";
}

/* Finale */
function showFinal() {
  modal.style.display = "none";
  showScreen("screen6");

  let wall = document.getElementById("loveWall");
  let text = "";
  for (let i = 0; i < 500; i++) {
    text += "I LOVE YOU DEV BABU 💖 ";
  }
  wall.innerText = text;
}
