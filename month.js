const messages = [
    "من أول يوم عرفتك فيه… حسّيت إن في شي مختلف 🌸",
    "ضحكتك صارت أمان، وكلامك راحة 🤍",
    "كل يوم معك كان أقرب لقلبي",
    "مر شهرين…",
    "وشهرين هذي ما كانت عادية أبداً ❤️",
    "كنتِ أجمل صدفة في حياتي",
    "وأحلى شعور عشته",
    "وأبغى أكمل الطريق معك…",
    "كل سنة، كل شهر، كل يوم 💕"
];

let index = 0;

function nextMessage() {
    if (index < messages.length) {
        typeText(messages[index]);
        index++;
    } else {
        showBigMessage();
    }
}

function typeText(text) {
    let i = 0;
    const textDiv = document.getElementById("text");
    textDiv.innerHTML = "";

    const interval = setInterval(() => {
        textDiv.innerHTML += text.charAt(i);
        i++;
        if (i >= text.length) clearInterval(interval);
    }, 45);
}

function showBigMessage() {
    document.querySelector(".container").style.display = "none";

    const bigMsg = document.getElementById("bigMessage");
    const line2 = document.getElementById("line2");

    bigMsg.style.display = "block";

    // قلوب متطايرة
    for (let i = 0; i < 28; i++) createHeart();

    // ظهور الجملة الثانية بعد ثواني
    setTimeout(() => {
        line2.style.transition = "opacity 1.2s ease";
        line2.style.opacity = 1;
    }, 2500);
}

function createHeart() {
    const heart = document.createElement("div");
    heart.classList.add("heart");
    heart.innerHTML = "❤️";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.animationDuration = (3 + Math.random() * 3) + "s";
    document.body.appendChild(heart);

    setTimeout(() => heart.remove(), 6000);
}
