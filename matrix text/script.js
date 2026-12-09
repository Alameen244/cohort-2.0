let h2 = document.querySelector("h2");
const letters = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ"
const text = h2.innerText
let interval;
let i = 0
let initialAnimation = 0;
h2.addEventListener("mouseenter", (e) => {
    if (interval) return;
    interval = setInterval(() => {
        h2.innerText = text.split("").map((ch, idx) => {
            if (i > idx) {
                return ch;
            }
            return letters.split("")[Math.floor(Math.random() * 53)]
        }).join("")
        initialAnimation += 2
        if (initialAnimation >= 20) {
            i += 1.5
        }
        if (i >= text.length) {
            clearInterval(interval)
            interval = null;
            h2.innerText = text;
            i = 0;
            initialAnimation = 0;
        }
    }, 50
    )

})

