document.addEventListener("DOMContentLoaded", () => {

  const buttons = document.querySelectorAll(".btn");

  // ANIMAÇÃO DE ENTRADA SUAVE
  buttons.forEach((btn, i) => {
    btn.style.opacity = "0";
    btn.style.transform = "translateY(30px) scale(0.95)";

    setTimeout(() => {
      btn.style.transition = "all 0.4s cubic-bezier(0.22, 1, 0.36, 1)";
      btn.style.opacity = "1";
      btn.style.transform = "translateY(0) scale(1)";
    }, i * 120);
  });

  // CLIQUE (COM SCALE + FEEDBACK)
  buttons.forEach(btn => {
    btn.addEventListener("click", () => {

      // vibração (mobile)
      if (navigator.vibrate) {
        navigator.vibrate(10);
      }

      btn.style.transform = "scale(0.92)";

      setTimeout(() => {
        btn.style.transform = "scale(1)";
      }, 120);

    });
  });

});


const profile = document.querySelector(".profile");

let angle = 0;

setInterval(() => {
  angle += 1;
  profile.style.background = `linear-gradient(${angle}deg, #8a2be2, #ff00cc)`;
}, 50);