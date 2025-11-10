// Game state
let currentMode = 'all';
let currentLogo = null;
let score = 0;
let streak = 0;
let usedLogos = [];

// DOM elements
const colorDisplay = document.getElementById('colorDisplay');
const guessInput = document.getElementById('guessInput');
const submitBtn = document.getElementById('submitBtn');
const skipBtn = document.getElementById('skipBtn');
const feedback = document.getElementById('feedback');
const scoreDisplay = document.getElementById('score');
const streakDisplay = document.getElementById('streak');
const resultModal = document.getElementById('resultModal');
const resultTitle = document.getElementById('resultTitle');
const logoReveal = document.getElementById('logoReveal');
const shareCard = document.getElementById('shareCard');
const cardCompany = document.getElementById('cardCompany');
const cardColors = document.getElementById('cardColors');
const closeModal = document.getElementById('closeModal');
const shareBtn = document.getElementById('shareBtn');
const nextBtn = document.getElementById('nextBtn');
const modeBtns = document.querySelectorAll('.mode-btn');

// Initialize game
function init() {
    loadNewLogo();
    setupEventListeners();
}

// Setup event listeners
function setupEventListeners() {
    submitBtn.addEventListener('click', handleGuess);
    skipBtn.addEventListener('click', skipLogo);
    closeModal.addEventListener('click', closeResultModal);
    nextBtn.addEventListener('click', closeResultModal);
    shareBtn.addEventListener('click', shareResult);

    guessInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            handleGuess();
        }
    });

    modeBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            setMode(e.target.dataset.mode);
        });
    });
}

// Set game mode
function setMode(mode) {
    currentMode = mode;
    usedLogos = [];

    // Update active button
    modeBtns.forEach(btn => btn.classList.remove('active'));
    document.querySelector(`[data-mode="${mode}"]`).classList.add('active');

    loadNewLogo();
    feedback.textContent = '';
    feedback.className = 'feedback';
}

// Get available logos based on mode
function getAvailableLogos() {
    let available = currentMode === 'all'
        ? LOGOS
        : LOGOS.filter(logo => logo.category === currentMode);

    // Filter out used logos
    available = available.filter(logo => !usedLogos.includes(logo.name));

    // Reset if all logos used
    if (available.length === 0) {
        usedLogos = [];
        available = currentMode === 'all'
            ? LOGOS
            : LOGOS.filter(logo => logo.category === currentMode);
    }

    return available;
}

// Load new logo
function loadNewLogo() {
    const available = getAvailableLogos();
    currentLogo = available[Math.floor(Math.random() * available.length)];
    usedLogos.push(currentLogo.name);

    displayColors(currentLogo.colors);
    guessInput.value = '';
    guessInput.focus();
}

// Display color boxes
function displayColors(colors) {
    colorDisplay.innerHTML = '';
    colors.forEach(color => {
        const colorBox = document.createElement('div');
        colorBox.className = 'color-box';
        colorBox.style.backgroundColor = color;
        colorBox.setAttribute('data-color', color);
        colorDisplay.appendChild(colorBox);
    });
}

// Handle guess
function handleGuess() {
    const guess = guessInput.value.trim().toLowerCase();

    if (!guess) {
        return;
    }

    const correctName = currentLogo.name.toLowerCase();
    const alternatives = currentLogo.alternatives || [];

    const isCorrect = guess === correctName ||
                      alternatives.some(alt => alt.toLowerCase() === guess);

    if (isCorrect) {
        score += 10;
        streak++;
        feedback.textContent = 'Correct!';
        feedback.className = 'feedback correct';
        updateScore();

        setTimeout(() => {
            showResult(true);
        }, 500);
    } else {
        streak = 0;
        feedback.textContent = `Incorrect. Try again!`;
        feedback.className = 'feedback incorrect';
        updateScore();
        guessInput.value = '';
    }
}

// Skip logo
function skipLogo() {
    streak = 0;
    updateScore();
    showResult(false);
}

// Update score display
function updateScore() {
    scoreDisplay.textContent = score;
    streakDisplay.textContent = streak;
}

// Show result modal
function showResult(wasCorrect) {
    resultTitle.textContent = wasCorrect ? 'Correct!' : `It was ${currentLogo.name}!`;

    // Show logo
    logoReveal.innerHTML = `
        <img src="${currentLogo.logoUrl}" alt="${currentLogo.name}" onerror="this.style.display='none'; this.parentNode.innerHTML='<div style=\\'padding: 40px; font-size: 3rem; font-weight: bold; color: #667eea;\\'>${currentLogo.name}</div>'">
    `;

    // Prepare share card
    cardCompany.textContent = currentLogo.name;
    cardColors.innerHTML = '';
    currentLogo.colors.forEach(color => {
        const colorBox = document.createElement('div');
        colorBox.className = 'card-color-box';
        colorBox.style.backgroundColor = color;
        cardColors.appendChild(colorBox);
    });

    resultModal.classList.remove('hidden');
}

// Close result modal
function closeResultModal() {
    resultModal.classList.add('hidden');
    feedback.textContent = '';
    feedback.className = 'feedback';
    loadNewLogo();
}

// Share result
async function shareResult() {
    const shareText = `I guessed ${currentLogo.name} from just its colors! 🎨\nScore: ${score} | Streak: ${streak}\n\nPlay Logo Color Guesser!`;

    if (navigator.share) {
        try {
            await navigator.share({
                title: 'Logo Color Guesser',
                text: shareText
            });
        } catch (err) {
            if (err.name !== 'AbortError') {
                copyToClipboard(shareText);
            }
        }
    } else {
        copyToClipboard(shareText);
    }
}

// Copy to clipboard
function copyToClipboard(text) {
    if (navigator.clipboard) {
        navigator.clipboard.writeText(text).then(() => {
            showShareFeedback('Copied to clipboard!');
        }).catch(() => {
            fallbackCopy(text);
        });
    } else {
        fallbackCopy(text);
    }
}

// Fallback copy method
function fallbackCopy(text) {
    const textArea = document.createElement('textarea');
    textArea.value = text;
    textArea.style.position = 'fixed';
    textArea.style.left = '-999999px';
    document.body.appendChild(textArea);
    textArea.focus();
    textArea.select();

    try {
        document.execCommand('copy');
        showShareFeedback('Copied to clipboard!');
    } catch (err) {
        showShareFeedback('Unable to copy');
    }

    document.body.removeChild(textArea);
}

// Show share feedback
function showShareFeedback(message) {
    const originalText = shareBtn.textContent;
    shareBtn.textContent = message;
    setTimeout(() => {
        shareBtn.textContent = originalText;
    }, 2000);
}

// Start game
init();
