 // Reasons database
const reasons = [
    {
        text: "Life-la namakku romba periya dreams, goals ellam irukkalam… aana sila neram, namma life-la oru nalla person vandhu namma days-a beautiful-ah maathiduvaanga. Enakku apdi vandha oru person Nee mattu tha. 💖",
        emoji: "🌷",
        gif: "gif1.gif"
    },
    {
        text: "Un kooda irundha time romba perusa irukkanum nu naan expect pannala… aana irundha ovvoru moment-um enakku special-ah irundhudhu. Unna pathi yosikkumbodhu, ‘indha ponnu en life-la vandhadhe oru beautiful moment’ nu thonum. 🫂",
        emoji: "✨",
        gif: "gif2.gif"
    },
    {
        text: "Unna en life-la eppadi irukkanum nu naan force panna virumbala. Aana oru wish mattum eppovume irukkum — nee enga irundhaalum, yaar kooda irundhaalum, un life-la nee unmaiyaave happy-ah irukkanum. Unakku pidicha life-a nee vaazhanum, un dreams ellam achieve pannanum, un smile eppovume apdiye irukkanum. 🥹💖",
        emoji: "🌸",
        gif: "gif1.gif"
    },
    {
        text: "And one day, namma rendu perum namma life-a thirumbi paakumbodhu, ‘previous days la  namma life-la romba beautiful-aana oru bond irundho’ nu sandhoshama ninaikka mudinja… adhuve enakku podhum.🥹💖",
        emoji: "💖",
        gif: "gif2.gif"
    },
     {
        text: "Happy Birthday, my special person. 🎂❤️\nNee en life-la vandha oru beautiful memory mattum illa… en life-la naan romba precious-ah ninaikkura oru part. ✨",
        emoji: "💖",
        gif: "gif1.gif"
    }
];

// State management
let currentReasonIndex = 0;
const reasonsContainer = document.getElementById('reasons-container');
const shuffleButton = document.querySelector('.shuffle-button');
const reasonCounter = document.querySelector('.reason-counter');
let isTransitioning = false;

// Create reason card with gif
function createReasonCard(reason) {
    const card = document.createElement('div');
    card.className = 'reason-card';
    
    const text = document.createElement('div');
    text.className = 'reason-text';
    text.innerHTML = `${reason.emoji} ${reason.text}`;
    
    const gifOverlay = document.createElement('div');
    gifOverlay.className = 'gif-overlay';
    gifOverlay.innerHTML = `<img src="${reason.gif}" alt="Friendship Memory">`;
    
    card.appendChild(text);
    card.appendChild(gifOverlay);
    
    gsap.from(card, {
        opacity: 0,
        y: 50,
        duration: 0.5,
        ease: "back.out"
    });

    return card;
}

// Display new reason
function displayNewReason() {
    if (isTransitioning) return;
    isTransitioning = true;

    if (currentReasonIndex < reasons.length) {
        const card = createReasonCard(reasons[currentReasonIndex]);
        reasonsContainer.appendChild(card);
        
        // Update counter
        reasonCounter.textContent = `Reason ${currentReasonIndex + 1} of ${reasons.length}`;
        
        currentReasonIndex++;

        // Check if we should transform the button
        if (currentReasonIndex === reasons.length) {
            gsap.to(shuffleButton, {
                scale: 1.1,
                duration: 0.5,
                ease: "elastic.out",
                onComplete: () => {
                    shuffleButton.textContent = "Enter Our Storylane 💫";
                    shuffleButton.classList.add('story-mode');
                    shuffleButton.addEventListener('click', () => {
                        gsap.to('body', {
                            opacity: 0,
                            duration: 1,
                            onComplete: () => {
                                window.location.href = 'last.html'; // Replace with the actual URL of the next page
                            }
                        });
                    });
                }
            });
        }

        // Create floating elements
        createFloatingElement();
        
        setTimeout(() => {
            isTransitioning = false;
        }, 500);
    } else {
        // Handle navigation to new page or section
        window.location.href = "#storylane";
        // Or trigger your next page functionality
    }
}

// Initialize button click
shuffleButton.addEventListener('click', () => {
    gsap.to(shuffleButton, {
        scale: 0.9,
        duration: 0.1,
        yoyo: true,
        repeat: 1
    });
    displayNewReason();
});

// Floating elements function (same as before)
function createFloatingElement() {
    const elements = ['🌸', '✨', '💖', '🦋', '⭐'];
    const element = document.createElement('div');
    element.className = 'floating';
    element.textContent = elements[Math.floor(Math.random() * elements.length)];
    element.style.left = Math.random() * window.innerWidth + 'px';
    element.style.top = Math.random() * window.innerHeight + 'px';
    element.style.fontSize = (Math.random() * 20 + 10) + 'px';
    document.body.appendChild(element);

    gsap.to(element, {
        y: -500,
        duration: Math.random() * 10 + 10,
        opacity: 0,
        onComplete: () => element.remove()
    });
}

// Custom cursor (same as before)
const cursor = document.querySelector('.custom-cursor');
document.addEventListener('mousemove', (e) => {
    gsap.to(cursor, {
        x: e.clientX - 15,
        y: e.clientY - 15,
        duration: 0.2
    });
});

// Create initial floating elements
setInterval(createFloatingElement, 2000);