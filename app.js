document.addEventListener('DOMContentLoaded', () => {
    
    // Element References
    const startBtn = document.getElementById('start-btn');
    const replayBtn = document.getElementById('replay-btn');
    const stopChaosBtn = document.getElementById('stop-chaos-btn');
    const chaosContainer = document.getElementById('chaos-container');
    const binoPhone = document.querySelector('.bino-phone');
    const chaosTimerDisplay = document.getElementById('chaos-timer');
    const calmTimerDisplay = document.getElementById('calm-timer');
    const chatArea = document.getElementById('bino-chat-area');
    const resultsContainer = document.getElementById('results-container');
    const summaryBanner = document.getElementById('summary-banner');

    // State Variables
    let timerInterval;
    let startTime;
    let calmFinished = false;

    const binoChatScript = [
        { sender: 'user', html: 'Need an electrician for a fan install', delay: 1000 },
        { sender: 'system', html: 'typing', delay: 1200 },
        { sender: 'bino', html: 'On it! Finding top-rated electricians in your area...', delay: 2000 },
        { sender: 'system', html: 'typing', delay: 1500 },
        { sender: 'bino', html: `<pre>Found 3 available now:
1. Sparky & Sons - ₹400 | ⭐4.8
2. Home Electric Co. - ₹350 | ⭐4.5
3. QuickWire Pro - ₹450 | ⭐4.9</pre>`, delay: 2000 },
        { sender: 'bino', html: 'Ready to book? 👍', delay: 800 },
    ];

    const formatTime = (ms) => (ms / 1000).toFixed(2).padStart(5, '0');

    const updateTimers = () => {
        const elapsed = Date.now() - startTime;
        chaosTimerDisplay.textContent = `${formatTime(elapsed)}s`;
        if (!calmFinished) {
            calmTimerDisplay.textContent = `${formatTime(elapsed)}s`;
        }
    };

    const runBinoAnimation = async () => {
        binoPhone.classList.add('is-active');
        
        for (const msg of binoChatScript) {
            await new Promise(resolve => setTimeout(resolve, msg.delay));
            if (msg.sender === 'system') {
                showTypingIndicator();
            } else {
                removeTypingIndicator();
                addChatBubble(msg.sender, msg.html);
            }
        }
        
        calmFinished = true;
        const finalTime = formatTime(Date.now() - startTime);
        calmTimerDisplay.textContent = `${finalTime}s ✓`;
        summaryBanner.querySelector('h2').textContent = `Bino finished in ${finalTime}s. The old way is... still going.`;
        stopChaosBtn.classList.remove('is-hidden');
    };

    const addChatBubble = (sender, html) => {
        const bubble = document.createElement('div');
        bubble.classList.add('chat-bubble', sender);
        bubble.innerHTML = html;
        chatArea.appendChild(bubble);
        chatArea.scrollTop = chatArea.scrollHeight;
    };
    
    const showTypingIndicator = () => { /* Logic to show typing indicator... */ };
    const removeTypingIndicator = () => { /* Logic to remove typing indicator... */ };

    const startComparison = () => {
        resetState();
        startBtn.classList.add('is-hidden');
        chaosContainer.classList.add('is-active');

        startTime = Date.now();
        timerInterval = setInterval(updateTimers, 30);
        
        runBinoAnimation();
    };

    const stopChaos = () => {
        clearInterval(timerInterval);
        chaosContainer.classList.remove('is-active');
        stopChaosBtn.classList.add('is-hidden');
        resultsContainer.classList.remove('is-hidden');
        resultsContainer.style.opacity = '1';
        resultsContainer.style.transform = 'translateY(0)';
        
        // Scroll to results
        resultsContainer.scrollIntoView({ behavior: 'smooth' });
    };

    const resetState = () => {
        clearInterval(timerInterval);
        calmFinished = false;
        
        chaosTimerDisplay.textContent = '00.00s';
        calmTimerDisplay.textContent = '00.00s';
        chatArea.innerHTML = '';
        
        chaosContainer.classList.remove('is-active');
        binoPhone.classList.remove('is-active');
        stopChaosBtn.classList.add('is-hidden');
        
        resultsContainer.classList.add('is-hidden');
        resultsContainer.style.opacity = '0';
        resultsContainer.style.transform = 'translateY(50px)';
        
        startBtn.classList.remove('is-hidden');
    };

    // Event Listeners
    startBtn.addEventListener('click', startComparison);
    stopChaosBtn.addEventListener('click', stopChaos);
    replayBtn.addEventListener('click', () => {
        resetState();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // Initial setup to avoid needing separate typing indicator functions
    const typingIndicatorHTML = `<div class="chat-bubble bino typing" id="typing-indicator"><span class="typing-dot"></span><span class="typing-dot"></span><span class="typing-dot"></span></div>`;
    showTypingIndicator = () => {
        if (!document.getElementById('typing-indicator')) {
            chatArea.insertAdjacentHTML('beforeend', typingIndicatorHTML);
            chatArea.scrollTop = chatArea.scrollHeight;
        }
    };
    removeTypingIndicator = () => {
        const indicator = document.getElementById('typing-indicator');
        if (indicator) indicator.remove();
    };
});