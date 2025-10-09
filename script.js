// Collection of positive quotes and affirmations
const goodVibes = [
    { text: "Believe you can and you're halfway there.", author: "Theodore Roosevelt" },
    { text: "The only way to do great work is to love what you do.", author: "Steve Jobs" },
    { text: "Every moment is a fresh beginning.", author: "T.S. Eliot" },
    { text: "You are braver than you believe, stronger than you seem, and smarter than you think.", author: "A.A. Milne" },
    { text: "The best time to plant a tree was 20 years ago. The second best time is now.", author: "Chinese Proverb" },
    { text: "Your limitation—it's only your imagination.", author: "Anonymous" },
    { text: "Great things never come from comfort zones.", author: "Anonymous" },
    { text: "Success doesn't just find you. You have to go out and get it.", author: "Anonymous" },
    { text: "Dream bigger. Do bigger.", author: "Anonymous" },
    { text: "Don't stop when you're tired. Stop when you're done.", author: "Anonymous" },
    { text: "Wake up with determination. Go to bed with satisfaction.", author: "Anonymous" },
    { text: "Do something today that your future self will thank you for.", author: "Sean Patrick Flanery" },
    { text: "Little things make big days.", author: "Anonymous" },
    { text: "It's going to be hard, but hard does not mean impossible.", author: "Anonymous" },
    { text: "Don't wait for opportunity. Create it.", author: "Anonymous" },
    { text: "Sometimes we're tested not to show our weaknesses, but to discover our strengths.", author: "Anonymous" },
    { text: "The key to success is to focus on goals, not obstacles.", author: "Anonymous" },
    { text: "Dream it. Believe it. Build it.", author: "Anonymous" },
    { text: "What you do today can improve all your tomorrows.", author: "Ralph Marston" },
    { text: "The harder you work for something, the greater you'll feel when you achieve it.", author: "Anonymous" },
    { text: "Start where you are. Use what you have. Do what you can.", author: "Arthur Ashe" },
    { text: "Happiness is not something ready made. It comes from your own actions.", author: "Dalai Lama" },
    { text: "The only impossible journey is the one you never begin.", author: "Tony Robbins" },
    { text: "You are enough just as you are.", author: "Meghan Markle" },
    { text: "Be yourself; everyone else is already taken.", author: "Oscar Wilde" },
    { text: "You are capable of amazing things.", author: "Anonymous" },
    { text: "Progress, not perfection.", author: "Anonymous" },
    { text: "You deserve your own compassion.", author: "Anonymous" },
    { text: "Every day may not be good, but there is something good in every day.", author: "Alice Morse Earle" },
    { text: "The future belongs to those who believe in the beauty of their dreams.", author: "Eleanor Roosevelt" }
];

// State management
let vibeCount = 0;
let currentQuoteIndex = -1;

// DOM elements
const quoteTextElement = document.getElementById('quote-text');
const quoteAuthorElement = document.getElementById('quote-author');
const newQuoteBtn = document.getElementById('new-quote-btn');
const vibeCountElement = document.getElementById('vibe-count');

// Get random quote that's different from the current one
function getRandomQuote() {
    let newIndex;
    do {
        newIndex = Math.floor(Math.random() * goodVibes.length);
    } while (newIndex === currentQuoteIndex && goodVibes.length > 1);
    
    currentQuoteIndex = newIndex;
    return goodVibes[newIndex];
}

// Display quote with animation
function displayQuote() {
    const quote = getRandomQuote();
    
    // Add fade out animation
    quoteTextElement.style.opacity = '0';
    quoteAuthorElement.style.opacity = '0';
    
    setTimeout(() => {
        quoteTextElement.textContent = quote.text;
        quoteAuthorElement.textContent = `— ${quote.author}`;
        
        // Fade in animation
        quoteTextElement.style.transition = 'opacity 0.5s ease-in';
        quoteAuthorElement.style.transition = 'opacity 0.5s ease-in';
        quoteTextElement.style.opacity = '1';
        quoteAuthorElement.style.opacity = '1';
    }, 300);
    
    // Increment and update vibe count
    vibeCount++;
    vibeCountElement.textContent = vibeCount;
    
    // Add celebration animation to counter
    vibeCountElement.style.transform = 'scale(1.3)';
    setTimeout(() => {
        vibeCountElement.style.transition = 'transform 0.3s ease';
        vibeCountElement.style.transform = 'scale(1)';
    }, 100);
}

// Event listeners
newQuoteBtn.addEventListener('click', displayQuote);

// Load initial quote on page load
window.addEventListener('DOMContentLoaded', () => {
    displayQuote();
});

// Add keyboard shortcut (Space bar) for new quote
document.addEventListener('keydown', (event) => {
    if (event.code === 'Space' && event.target === document.body) {
        event.preventDefault();
        displayQuote();
    }
});
