const openGiftButton = document.getElementById("open-gift");

openGiftButton.addEventListener("click", () => {
    const introduction = document.getElementById("introduction");

    introduction.scrollIntoView({
        behavior: "smooth"
    });
});



const memoryCards = document.querySelectorAll(".memory-card");

const memoryObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            memoryObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.4
});

memoryCards.forEach((card) => {
    memoryObserver.observe(card);
});



const envelope = document.getElementById("envelope");
const letterOverlay = document.getElementById("letter-overlay");

envelope.addEventListener("click", () => {
    envelope.querySelector(".envelope").classList.add("open");

    setTimeout(() => {
        letterOverlay.classList.add("open");
    }, 500);
});

letterOverlay.addEventListener("click", () => {
    letterOverlay.classList.remove("open");

    setTimeout(() => {
            envelope.querySelector(".envelope").classList.remove("open");
        }, 500);
});