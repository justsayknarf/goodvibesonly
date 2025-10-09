// Array of positive vibes messages
const goodVibes = [
    "You are capable of amazing things! 🌟",
    "Today is full of possibilities! ✨",
    "Your positive energy is contagious! 💫",
    "Believe in yourself - you've got this! 💪",
    "Every day is a fresh start! 🌅",
    "You are stronger than you know! 🦁",
    "Your smile can brighten someone's day! 😊",
    "Great things are coming your way! 🎯",
    "You make a difference in this world! 🌍",
    "Your potential is limitless! 🚀",
    "You are worthy of all good things! 💝",
    "Keep going - you're doing great! 🌈",
    "Your kindness makes the world better! 🌻",
    "You have the power to create change! ⚡",
    "Today is your day to shine! ⭐",
    "You are loved and appreciated! 💖",
    "Your dreams are within reach! 🎨",
    "You inspire others without even knowing it! 🌺",
    "Everything you need is already inside you! 🧘",
    "You are exactly where you need to be! 🌸",
    "Your journey is uniquely beautiful! 🦋",
    "You bring joy to those around you! 🎉",
    "Your courage is admirable! 🦅",
    "You are growing and evolving every day! 🌱",
    "Your authenticity is your superpower! 💎"
];

let vibeCount = 0;

// DOM elements
const vibeMessage = document.getElementById('vibeMessage');
const newVibeBtn = document.getElementById('newVibeBtn');
const vibeCountDisplay = document.getElementById('vibeCount');

// Load saved count from localStorage
if (localStorage.getItem('vibeCount')) {
    vibeCount = parseInt(localStorage.getItem('vibeCount'));
    vibeCountDisplay.textContent = vibeCount;
}

// Function to get a random vibe
function getRandomVibe() {
    const randomIndex = Math.floor(Math.random() * goodVibes.length);
    return goodVibes[randomIndex];
}

// Function to update the vibe message with animation
function updateVibeMessage() {
    // Fade out
    vibeMessage.style.opacity = '0';
    vibeMessage.style.transform = 'translateY(-10px)';
    
    setTimeout(() => {
        vibeMessage.textContent = getRandomVibe();
        vibeCount++;
        vibeCountDisplay.textContent = vibeCount;
        
        // Save count to localStorage
        localStorage.setItem('vibeCount', vibeCount);
        
        // Fade in
        vibeMessage.style.opacity = '1';
        vibeMessage.style.transform = 'translateY(0)';
    }, 300);
}

// Add transition styles
vibeMessage.style.transition = 'all 0.3s ease';

// Event listener for button
newVibeBtn.addEventListener('click', updateVibeMessage);

// Optional: Get a vibe when page loads (after a short delay)
setTimeout(() => {
    if (vibeCount === 0) {
        updateVibeMessage();
    }
}, 500);
