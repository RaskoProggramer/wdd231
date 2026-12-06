const messageDisplay = document.getElementById('visit-message');

// 2. Constants for time conversion
const MS_PER_DAY = 1000 * 60 * 60 * 24;
const now = Date.now();

const lastVisit = localStorage.getItem('lastVisit');

if (!lastVisit) {
  messageDisplay.textContent = "Welcome! Let us know if you have any questions.";
} else {
  const timeDifference = now - Number(lastVisit);
  const daysBetween = Math.floor(timeDifference / MS_PER_DAY);


  if (daysBetween < 1) {
    messageDisplay.textContent = "Back so soon! Awesome!";
    messageDisplay.classList.add('soon');
  } else {
    const dayLabel = daysBetween === 1 ? "day" : "days";
    messageDisplay.textContent = `You last visited ${daysBetween} ${dayLabel} ago.`;
    messageDisplay.classList.add('returning');
  }
}

localStorage.setItem('lastVisit', now.toString());