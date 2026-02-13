const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");
const card = document.querySelector(".card");
const popup = document.getElementById("popup");


noBtn.addEventListener("mouseover", () => {
    const cardRect = card.getBoundingClientRect();

    const maxX = cardRect.width - noBtn.offsetWidth;
    const maxY = cardRect.height - noBtn.offsetHeight;

    const randomX = Math.random() * maxX;
    const randomY = Math.random() * maxY;

    noBtn.style.position = "absolute";
    noBtn.style.left = randomX + "px";
    noBtn.style.top = randomY + "px";
    noBtn.innerText = "Yel Nakopadu 🙂";

    noBtn.addEventListener("mouseover", () => {

});

});
yesBtn.addEventListener("click", () => {
    popup.style.display = "flex";
});


