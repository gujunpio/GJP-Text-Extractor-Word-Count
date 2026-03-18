document.addEventListener('DOMContentLoaded', () => {
    // DOM Elements
    const textInput = document.getElementById('text-input');
    const wordCountEl = document.getElementById('word-count');
    const charCountEl = document.getElementById('char-count');
    const sentenceCountEl = document.getElementById('sentence-count');
    const readingTimeEl = document.getElementById('reading-time');
    const speakingTimeEl = document.getElementById('speaking-time');
    
    const readingWpmInput = document.getElementById('reading-wpm');
    const speakingWpmInput = document.getElementById('speaking-wpm');
    const clearBtn = document.getElementById('clear-btn');

    // State
    let readingWPM = parseInt(readingWpmInput.value) || 250;
    let speakingWPM = parseInt(speakingWpmInput.value) || 150;

    // Helper to format time
    const formatTime = (minutes) => {
        if (minutes === 0) return '0m 0s';
        const m = Math.floor(minutes);
        const s = Math.round((minutes - m) * 60);
        
        if (m === 0) return `${s}s`;
        if (s === 0) return `${m}m`;
        return `${m}m ${s}s`;
    };

    // Main analysis function
    const analyzeText = () => {
        const text = textInput.value;
        
        // Character count (including spaces)
        const charCount = text.length;
        
        // Word count
        // Match sequences of word characters. 
        // Using a regex handling most standard word boundaries
        const words = text.trim().match(/\S+/g);
        const wordCount = words ? words.length : 0;
        
        // Sentence count
        // Match sequences that end with . ! or ?
        const sentenceMatch = text.match(/[^\.!\?]+[\.!\?]+/g);
        const sentenceCount = sentenceMatch ? sentenceMatch.length : (text.trim() ? 1 : 0);
        // Fallback for an unfinished sentence at the end if there is valid text
        const totalSentences = (text.trim() && !text.trim().match(/[\.!\?]$/)) ? sentenceCount + 1 : sentenceCount;
        const adjustedSentenceCount = wordCount === 0 ? 0 : totalSentences;

        // Calculate times
        const readingMinutes = wordCount / readingWPM;
        const speakingMinutes = wordCount / speakingWPM;

        // Update UI with animation
        updateCounter(wordCountEl, wordCount);
        updateCounter(charCountEl, charCount);
        updateCounter(sentenceCountEl, adjustedSentenceCount);
        
        readingTimeEl.textContent = formatTime(readingMinutes);
        speakingTimeEl.textContent = formatTime(speakingMinutes);
    };

    // Animation helper for numbers
    const updateCounter = (element, targetValue) => {
        const currentValue = parseInt(element.textContent.replace(/,/g, '')) || 0;
        if (currentValue === targetValue) return;
        
        // Animate simply by setting the value directly for text inputs to avoid jank on fast typing
        // Formatting with commas
        element.textContent = targetValue.toLocaleString('en-US');
    };

    // Event Listeners
    textInput.addEventListener('input', analyzeText);

    readingWpmInput.addEventListener('change', (e) => {
        readingWPM = parseInt(e.target.value) || 250;
        analyzeText();
    });

    speakingWpmInput.addEventListener('change', (e) => {
        speakingWPM = parseInt(e.target.value) || 150;
        analyzeText();
    });
    
    clearBtn.addEventListener('click', () => {
        textInput.value = '';
        analyzeText();
        textInput.focus();
    });

    // Initial analysis (in case there's cached text in the textarea)
    analyzeText();
});
