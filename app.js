// Good Vibes Only - Positive Quote Generator

const quotes = [
    {
        text: "Believe you can and you're halfway there.",
        author: "Theodore Roosevelt"
    },
    {
        text: "The only way to do great work is to love what you do.",
        author: "Steve Jobs"
    },
    {
        text: "Happiness is not something ready made. It comes from your own actions.",
        author: "Dalai Lama"
    },
    {
        text: "The best time to plant a tree was 20 years ago. The second best time is now.",
        author: "Chinese Proverb"
    },
    {
        text: "Your limitation—it's only your imagination.",
        author: "Unknown"
    },
    {
        text: "Great things never come from comfort zones.",
        author: "Unknown"
    },
    {
        text: "Success doesn't just find you. You have to go out and get it.",
        author: "Unknown"
    },
    {
        text: "Dream it. Wish it. Do it.",
        author: "Unknown"
    },
    {
        text: "The harder you work for something, the greater you'll feel when you achieve it.",
        author: "Unknown"
    },
    {
        text: "Don't stop when you're tired. Stop when you're done.",
        author: "Unknown"
    },
    {
        text: "Wake up with determination. Go to bed with satisfaction.",
        author: "Unknown"
    },
    {
        text: "Do something today that your future self will thank you for.",
        author: "Sean Patrick Flanery"
    },
    {
        text: "Little things make big days.",
        author: "Unknown"
    },
    {
        text: "It's going to be hard, but hard does not mean impossible.",
        author: "Unknown"
    },
    {
        text: "Don't wait for opportunity. Create it.",
        author: "Unknown"
    },
    {
        text: "Sometimes we're tested not to show our weaknesses, but to discover our strengths.",
        author: "Unknown"
    },
    {
        text: "The key to success is to focus on goals, not obstacles.",
        author: "Unknown"
    },
    {
        text: "Dream bigger. Do bigger.",
        author: "Unknown"
    },
    {
        text: "Don't be pushed around by the fears in your mind. Be led by the dreams in your heart.",
        author: "Roy T. Bennett"
    },
    {
        text: "Work hard in silence, let your success be the noise.",
        author: "Frank Ocean"
    },
    {
        text: "The only impossible journey is the one you never begin.",
        author: "Tony Robbins"
    },
    {
        text: "Everything you've ever wanted is on the other side of fear.",
        author: "George Addair"
    },
    {
        text: "Believe in yourself. You are braver than you think, more talented than you know, and capable of more than you imagine.",
        author: "Roy T. Bennett"
    },
    {
        text: "Start where you are. Use what you have. Do what you can.",
        author: "Arthur Ashe"
    },
    {
        text: "When you have a dream, you've got to grab it and never let go.",
        author: "Carol Burnett"
    },
    {
        text: "Life is like riding a bicycle. To keep your balance, you must keep moving.",
        author: "Albert Einstein"
    },
    {
        text: "It is during our darkest moments that we must focus to see the light.",
        author: "Aristotle"
    },
    {
        text: "Be yourself; everyone else is already taken.",
        author: "Oscar Wilde"
    },
    {
        text: "You are never too old to set another goal or to dream a new dream.",
        author: "C.S. Lewis"
    },
    {
        text: "Try to be a rainbow in someone's cloud.",
        author: "Maya Angelou"
    }
];

// State management
let quoteCount = 0;
let currentQuoteIndex = -1;

// DOM elements
const quoteElement = document.getElementById('quote');
const authorElement = document.getElementById('author');
const newQuoteBtn = document.getElementById('newQuoteBtn');
const quoteCountElement = document.getElementById('quoteCount');

// Load saved count from localStorage
function loadQuoteCount() {
    const savedCount = localStorage.getItem('goodVibesCount');
    if (savedCount) {
        quoteCount = parseInt(savedCount, 10);
        updateQuoteCount();
    }
}

// Save count to localStorage
function saveQuoteCount() {
    localStorage.setItem('goodVibesCount', quoteCount.toString());
}

// Update quote count display
function updateQuoteCount() {
    quoteCountElement.textContent = quoteCount;
}

// Get random quote (avoiding immediate repeats)
function getRandomQuote() {
    let randomIndex;
    do {
        randomIndex = Math.floor(Math.random() * quotes.length);
    } while (randomIndex === currentQuoteIndex && quotes.length > 1);
    
    currentQuoteIndex = randomIndex;
    return quotes[randomIndex];
}

// Display new quote with animation
function displayNewQuote() {
    const quote = getRandomQuote();
    
    // Add fade-out animation
    quoteElement.style.opacity = '0';
    authorElement.style.opacity = '0';
    
    setTimeout(() => {
        quoteElement.textContent = quote.text;
        authorElement.textContent = `— ${quote.author}`;
        
        // Add fade-in animation
        quoteElement.style.opacity = '1';
        authorElement.style.opacity = '1';
        
        // Increment and save count
        quoteCount++;
        updateQuoteCount();
        saveQuoteCount();
    }, 300);
}

// Add transition styles
quoteElement.style.transition = 'opacity 0.3s ease';
authorElement.style.transition = 'opacity 0.3s ease';

// Event listener
newQuoteBtn.addEventListener('click', displayNewQuote);

// Keyboard shortcut (Space or Enter)
document.addEventListener('keydown', (event) => {
    if (event.code === 'Space' || event.code === 'Enter') {
        event.preventDefault();
        displayNewQuote();
    }
});

// Initialize
loadQuoteCount();

// Display a random quote on page load after a short delay
setTimeout(() => {
    const quote = getRandomQuote();
    quoteElement.textContent = quote.text;
    authorElement.textContent = `— ${quote.author}`;
    quoteCount++;
    updateQuoteCount();
    saveQuoteCount();
}, 500);
