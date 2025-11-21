const textDisplay = document.getElementById("textDisplay");
const inputArea = document.getElementById("inputArea");
const timerDisplay = document.getElementById("timer");
const speedDisplay = document.getElementById("speed");
const accuracyDisplay = document.getElementById("accuracy");
const sampleTexts = [
  "Typing is a fundamental skill in the digital age. Whether you're writing emails, coding, or chatting, speed and accuracy matter. Practicing regularly helps improve muscle memory and reduces errors. This test is designed to challenge your focus and precision. Try to maintain a steady rhythm and avoid looking at the keyboard. The more you type, the better you get. Don't worry about mistakes—just keep going. Over time, you'll notice your speed increasing and your confidence growing. Typing fast is not just about hitting keys quickly, but about thinking clearly and staying calm under pressure.",
  "In today's fast-paced world, communication is key. Typing efficiently allows you to express ideas quickly and clearly. This test helps you measure your typing speed and accuracy. Focus on each word, and try not to rush. Mistakes happen, but learning from them is part of the process. The goal is to improve over time. With consistent practice, your typing will become second nature. Remember to sit comfortably, keep your wrists relaxed, and maintain good posture. These small habits make a big difference. Ready to begin? Take a deep breath and start typing your way to mastery.",
  "Typing tests are a great way to sharpen your skills. They challenge your ability to stay focused and accurate under time pressure. Each paragraph is crafted to test common words and sentence structures. As you type, pay attention to punctuation and spacing. These details affect your overall score. The more you practice, the more fluent your typing becomes. It's not just about speed—it's about clarity and control. This test gives you a snapshot of your current ability. Use it as a benchmark and aim to improve with each attempt. Let's see how fast and accurately you can type today."
];

let startTime, interval;
let sampleText = textDisplay.textContent;
let isRunning = false;

function startTest() {
  // Select a random paragraph
  const randomIndex = Math.floor(Math.random() * sampleTexts.length);
  sampleText = sampleTexts[randomIndex];
  textDisplay.textContent = sampleText;

  // Reset and start test
  inputArea.value = "";
  inputArea.disabled = false;
  inputArea.focus();
  startTime = new Date().getTime();
  timerDisplay.textContent = "0";
  speedDisplay.textContent = "0";
  accuracyDisplay.textContent = "0";
  clearInterval(interval);
  interval = setInterval(updateTimer, 1000);
  isRunning = true;
}

function stopTest() {
  clearInterval(interval);
  inputArea.disabled = true;
  isRunning = false;
  saveScore();
  showLeaderboard();
}

function saveScore() {
  const name = document.getElementById("username").value.trim() || "Anonymous";
  const wpm = parseInt(speedDisplay.textContent);
  const accuracy = parseInt(accuracyDisplay.textContent);
  const timestamp = new Date().toLocaleString(); // readable date and time

  const newEntry = { name, wpm, accuracy, timestamp };
  let scores = JSON.parse(localStorage.getItem("typingScores")) || [];

  scores.push(newEntry);
  scores.sort((a, b) => b.wpm - a.wpm); // Sort by WPM descending
  scores = scores.slice(0, 5); // Keep top 5

  localStorage.setItem("typingScores", JSON.stringify(scores));
}

function resetLeaderboard() {
  localStorage.removeItem("typingScores");
  showLeaderboard();
}

function showLeaderboard() {
  const leaderboard = document.getElementById("leaderboard");
  leaderboard.innerHTML = "";

  const scores = JSON.parse(localStorage.getItem("typingScores")) || [];
  scores.forEach((entry, index) => {
    const li = document.createElement("li");
    li.textContent = `${index + 1}. ${entry.name} - ${entry.wpm} WPM, ${entry.accuracy}% Accuracy (${entry.timestamp})`;
    leaderboard.appendChild(li);
  });
}


function restartTest() {
  stopTest();
  inputArea.value = "";
  timerDisplay.textContent = "0";
  speedDisplay.textContent = "0";
  accuracyDisplay.textContent = "0";
}

function updateTimer() {
  if (!isRunning) return;
  let currentTime = new Date().getTime();
  let seconds = Math.floor((currentTime - startTime) / 1000);
  timerDisplay.textContent = seconds;
  calculateStats();
}

function calculateStats() {
  let typedText = inputArea.value;
  let wordsTyped = typedText.trim().split(/\s+/).length;
  let seconds = parseInt(timerDisplay.textContent);
  let wpm = seconds > 0 ? Math.round((wordsTyped / seconds) * 60) : 0;
  speedDisplay.textContent = wpm;

  let correctChars = 0;
  for (let i = 0; i < typedText.length; i++) {
    if (typedText[i] === sampleText[i]) {
      correctChars++;
    }
  }
  let accuracy = typedText.length > 0 ? Math.round((correctChars / typedText.length) * 100) : 0;
  accuracyDisplay.textContent = accuracy;
}