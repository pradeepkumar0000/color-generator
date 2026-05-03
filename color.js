const genBtn = document.getElementById("gen-btn");
const colorItems = document.querySelectorAll(".color-item");

// Function to generate Random Hex
function getNewColor() {
    const symbols = "0123456789ABCDEF";
    let color = "#";
    for (let i = 0; i < 6; i++) {
        color += symbols[Math.floor(Math.random() * 16)];
    }
    return color;
}

// Function to update all colors
function refreshPalette() {
    colorItems.forEach(item => {
        const color = getNewColor();
        item.style.backgroundColor = color;
        item.querySelector(".hex").innerText = color;
    });
}

// Event Listeners
genBtn.addEventListener("click", refreshPalette);

document.addEventListener("keydown", (e) => {
    if (e.code === "Space") {
        e.preventDefault(); // Page scroll hone se rokne ke liye
        refreshPalette();
    }
});

// Load first palette on start
refreshPalette();
const heading = document.getElementById('animated-heading');
const text = heading.innerText;

// Har letter ko span mein convert karna
heading.innerHTML = text.split("").map(letter => {
    // Agar space hai toh space hi rehne do, warna span banao
    return letter === " " ? " " : `<span>${letter}</span>`;
}).join("");

// Hover par random color apply karne ka logic
const spans = heading.querySelectorAll('span');

spans.forEach(span => {
    span.addEventListener('mouseenter', () => {
        // Random Hex Color generator
        const randomColor = "#" + Math.floor(Math.random()*16777215).toString(16).padStart(6, '0');
        span.style.color = randomColor;
    });

    // Optional: Mouse hatne par wapas black karne ke liye niche wala code use karein
    /*
    span.addEventListener('mouseleave', () => {
        span.style.color = "#1a1a1a";
    });
    */
});

const colorList = [
    {
        name: "Sunset Orange",
        hex: "#FF5F1F",
        desc: "A vibrant and energetic shade that brings the warmth of a setting sun to your designs."
    },
    {
        name: "Emerald Green",
        hex: "#50C878",
        desc: "A lush, elegant green that represents nature, vitality, and renewal."
    },
    {
        name: "Royal Purple",
        hex: "#7851A9",
        desc: "Deep and sophisticated, this shade adds a touch of luxury and creativity."
    },
    {
        name: "Digital Blue",
        hex: "#0070FF",
        desc: "Dynamic, modern blue energizes visual spaces, evoking innovation."
    },
    {
        name: "Soft Rose",
        hex: "#FFB7C5",
        desc: "A gentle and calming pink that adds a sense of comfort and kindness."
    }
];

function updateColorOfTheDay() {
    // Aaj ki date nikalne ke liye
    const today = new Date();
    // Date ko ek number mein badalna (e.g., 3 agar aaj 3rd May hai)
    const dayOfYear = today.getDate(); 
    
    // List mein se color select karna (Index 0 se start hota hai)
    // % use karne se agar list khatam ho jaye toh wapas shuru se shuru hoga
    const colorIndex = dayOfYear % colorList.length;
    const todayColor = colorList[colorIndex];

    // Website par update karna
    document.getElementById("daily-swatch").style.backgroundColor = todayColor.hex;
    document.getElementById("daily-hex").innerText = todayColor.hex;
    document.getElementById("daily-name").innerText = todayColor.name;
    document.getElementById("daily-desc").innerText = todayColor.desc;
}

// Function ko run karein
updateColorOfTheDay();

const scrubText = document.getElementById('scrub-text');
const textStr = scrubText.innerText;

// 1. Har character ko span mein wrap karna
scrubText.innerHTML = textStr.split("").map(char => {
    return char === " " ? " " : `<span>${char}</span>`;
}).join("");

const letters = scrubText.querySelectorAll('span');

// 2. Mousemove event jo track karega ki pointer kaha hai
letters.forEach(span => {
    span.addEventListener('mouseenter', () => {
        // Random Color generate karna
        const randomHue = Math.floor(Math.random() * 360);
        const randomColor = `hsl(${randomHue}, 80%, 50%)`; // HSL se bright colors milte hain
        
        span.style.color = randomColor;
        
        // Letter ko thoda bounce effect dene ke liye (Optional)
        span.style.transform = "scale(1.1)";
        setTimeout(() => {
            span.style.transform = "scale(1)";
        }, 200);
    });

    // Agar aap chahte hain ki mouse hatne ke baad wapas light ho jaye,
    // toh niche wala part uncomment kar dein. 
    // Video mein colors reh jaate hain, isliye maine isse abhi disabled rakha hai.
    /*
    span.addEventListener('mouseleave', () => {
        span.style.color = "#f0f0f0";
    });
    */
});