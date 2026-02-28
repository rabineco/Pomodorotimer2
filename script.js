const WORK_MINUTES = 25;
const BREAK_MINUTES = 5;

let minutes = WORK_MINUTES;
let seconds = 0;
let isRunning = false;
let timerInterval = null;
let isWorkMode = true;

const minutesDisplay = document.getElementById('minutes');
const secondsDisplay = document.getElementById('seconds');
const startBtn = document.getElementById('start-btn');
const pauseBtn = document.getElementById('pause-btn');
const resetBtn = document.getElementById('reset-btn');
const workBtn = document.getElementById('work-btn');
const breakBtn = document.getElementById('break-btn');
const timerDisplay = document.querySelector('.timer-display');
const body = document.body;

function updateDisplay() {
    minutesDisplay.textContent = minutes.toString().padStart(2, '0');
    secondsDisplay.textContent = seconds.toString().padStart(2, '0');
    
    // Update document title for background tracking
    document.title = `${minutesDisplay.textContent}:${secondsDisplay.textContent} - ${isWorkMode ? '作業' : '休憩'} - ポモドーロ`;
}

function switchMode(toWorkMode) {
    if (isRunning) {
        if (!confirm('タイマーは実行中です。モードを切り替えるとリセットされます。よろしいですか？')) {
            return;
        }
        pauseTimer();
    }
    
    isWorkMode = toWorkMode;
    
    if (isWorkMode) {
        minutes = WORK_MINUTES;
        workBtn.classList.add('active');
        breakBtn.classList.remove('active');
        body.classList.remove('break-mode');
    } else {
        minutes = BREAK_MINUTES;
        breakBtn.classList.add('active');
        workBtn.classList.remove('active');
        body.classList.add('break-mode');
    }
    
    seconds = 0;
    updateDisplay();
}

function startTimer() {
    if (isRunning) return;
    
    isRunning = true;
    timerDisplay.classList.remove('paused');
    
    timerInterval = setInterval(() => {
        if (seconds === 0) {
            if (minutes === 0) {
                // Timer finished
                clearInterval(timerInterval);
                isRunning = false;
                timerDisplay.classList.add('paused');
                
                // Use a slight delay so the UI updates to 00:00 before alerting
                setTimeout(() => {
                    alert(isWorkMode ? '作業時間が終了しました！休憩しましょう。' : '休憩時間が終了しました！作業に戻りましょう。');
                    switchMode(!isWorkMode);
                }, 10);
                return;
            }
            minutes--;
            seconds = 59;
        } else {
            seconds--;
        }
        updateDisplay();
    }, 1000);
}

function pauseTimer() {
    if (!isRunning) return;
    
    clearInterval(timerInterval);
    isRunning = false;
    timerDisplay.classList.add('paused');
}

function resetTimer() {
    pauseTimer();
    minutes = isWorkMode ? WORK_MINUTES : BREAK_MINUTES;
    seconds = 0;
    updateDisplay();
}

// Event Listeners
startBtn.addEventListener('click', startTimer);
pauseBtn.addEventListener('click', pauseTimer);
resetBtn.addEventListener('click', resetTimer);

workBtn.addEventListener('click', () => switchMode(true));
breakBtn.addEventListener('click', () => switchMode(false));

// Initial setup
timerDisplay.classList.add('paused');
updateDisplay();
