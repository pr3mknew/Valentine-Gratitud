// Handle button clicks
function selectOption(option) {
    if (option === 'yes') {
        flashRainbowColors(() => {
            document.getElementById('question').style.display = 'none';
            document.getElementById('options').style.display = 'none';
            displayCatHeartSequence();
        });
    } else if (option === 'no') {
        const noButton = document.getElementById('no-button');
        noButton.innerText = 'You sure?';

        const yesButton = document.getElementById('yes-button');
        const currentFontSize = window.getComputedStyle(yesButton).getPropertyValue('font-size');
        const maxSize = 100; // max font size in px
        const newSize = Math.min(parseFloat(currentFontSize) * 2, maxSize);
        yesButton.style.fontSize = newSize + 'px';
    } else {
        alert('Invalid option!');
    }
}

// Flash rainbow background
function flashRainbowColors(callback) {
    const colors = ['#ff0000', '#ff7f00', '#ffff00', '#00ff00', '#0000ff', '#4b0082', '#9400d3'];
    let i = 0;
    const interval = setInterval(() => {
        document.body.style.backgroundColor = colors[i];
        i = (i + 1) % colors.length;
    }, 200);

    setTimeout(() => {
        clearInterval(interval);
        document.body.style.backgroundColor = '';
        if (callback) callback();
    }, 2000);
}

function displayCatHeartSequence() {
    const container = document.getElementById('image-container');
    container.innerHTML = '';

    // 1️⃣ Display cat-heart.gif
    const catHeart = new Image();
    catHeart.src = 'cat-heart.gif';
    catHeart.alt = 'Cat Heart';
    container.appendChild(catHeart);

    // 2️⃣ After 1 second, hide cat-heart
    setTimeout(() => {
        container.innerHTML = ''; // remove cat-heart

        // 3️⃣ Wait 2 seconds, then show sorry text + sorry.gif
        setTimeout(() => {
            const sorryContainer = document.getElementById('sorry-container');
            sorryContainer.style.display = 'block';

            // Trigger fade-in
            setTimeout(() => {
                sorryContainer.classList.add('show');
            }, 50); // tiny delay to allow the browser to register display change

            // 4️⃣ Start magical hearts after 0.5s
            setTimeout(createMagicalHearts, 500);
        }, 2000);

    }, 1000); // cat-heart displays for 1 second
}



// Floating heart particles
function createHeartParticles() {
    const container = document.body;

    for (let i = 0; i < 30; i++) {
        const heart = document.createElement("div");
        heart.innerHTML = "❤️";
        heart.classList.add("heart");

        heart.style.left = Math.random() * 100 + "vw";
        heart.style.fontSize = (Math.random() * 40 + 20) + "px"; // 20-60px
        heart.style.animationDuration = (Math.random() * 6 + 6) + "s"; // 6-12s
        container.appendChild(heart);

        setTimeout(() => heart.remove(), 12000);
    }

    // Repeat every 2 seconds
    setTimeout(createHeartParticles, 2000);
}

// Display initial cat.gif
function displayCat() {
    const container = document.getElementById('image-container');
    const catImage = new Image();
    catImage.src = 'cat.gif';
    catImage.alt = 'Cat';
    container.appendChild(catImage);
}

// Run on page load
displayCat();
