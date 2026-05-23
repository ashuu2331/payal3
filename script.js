// Hearts
function createHearts() {

    const hearts = document.querySelector('.hearts');

    for(let i = 0; i < 25; i++) {

        let heart = document.createElement('span');

        heart.style.left = Math.random() * 100 + "vw";
        heart.style.animationDuration = (5 + Math.random() * 5) + "s";
        heart.style.opacity = Math.random();

        hearts.appendChild(heart);
    }
}

createHearts();

// Popup
function showLetter() {
    document.getElementById("letter").style.display = "flex";
}

function closeLetter() {
    document.getElementById("letter").style.display = "none";
}