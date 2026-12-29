// ==========================================================
// Habitly - Week 2
// Add, complete, delete, save and render habits with JavaScript.
// ==========================================================

const STORAGE_KEY = "habitly-week2-habits";
const starterHabits = [
  { id: 1, name: "Drink 8 glasses of water", emoji: "💧", completedDates: [] },
  { id: 2, name: "Morning run", emoji: "🏃", completedDates: [] },
  { id: 3, name: "Read 20 pages", emoji: "📚", completedDates: [] },
  { id: 4, name: "Solve one DSA problem", emoji: "💻", completedDates: [] },
  { id: 5, name: "10 minutes of meditation", emoji: "🧘", completedDates: [] }
];

const habitList = document.getElementById("habit-list");
const habitForm = document.getElementById("habit-form");
const habitInput = document.getElementById("habit-input");
const formMessage = document.getElementById("form-message");
const doneTodayElement = document.getElementById("done-today");
const totalHabitsElement = document.getElementById("total-habits");
const progressPercentElement = document.getElementById("progress-percent");
const todayDateElement = document.getElementById("today-date");
const quoteTextElement = document.getElementById("quote-text");
const quoteAuthorElement = document.getElementById("quote-author");

let selectedEmoji = "⭐";
let habits = loadHabits();

// Use local time. Do not use toISOString(), which uses UTC.
function getToday() {
  return new Date().toLocaleDateString("en-CA");
}

function getDateString(daysAgo) {
  const date = new Date();
  date.setDate(date.getDate() - daysAgo);
  return date.toLocaleDateString("en-CA");
}

function calculateStreak(completedDates) {
  let streak = 0;

  let daysAgo = completedDates.includes(getDateString(0)) ? 0 : 1;

  while (completedDates.includes(getDateString(daysAgo))) {
    streak++;
    daysAgo++;
  }

  return streak;
}

function loadHabits() {
  try {
    const savedHabits = localStorage.getItem(STORAGE_KEY);
    if (savedHabits === null) return starterHabits.map(habit => ({ ...habit, completedDates: [] }));

    const parsedHabits = JSON.parse(savedHabits);
    if (!Array.isArray(parsedHabits)) throw new Error("Saved habits are not an array");

    return parsedHabits.filter(habit =>
      habit && Number.isFinite(habit.id) && typeof habit.name === "string" &&
      typeof habit.emoji === "string" && Array.isArray(habit.completedDates)
    );
  } catch (error) {
    console.warn("Could not load saved habits. Starter habits will be used.", error);
    return starterHabits.map(habit => ({ ...habit, completedDates: [] }));
  }
}

function saveHabits() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(habits));
  } catch (error) {
    console.error("Your habits could not be saved in this browser.", error);
    showMessage("Your browser could not save the changes. Check its storage settings.", "error");
  }
}

function escapeHTML(value) {
  return value.replace(/[&<>"']/g, character => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
  })[character]);
}

function createHabitCard(habit) {
  const completed = habit.completedDates.includes(getToday());
  const safeName = escapeHTML(habit.name);
  const streak = calculateStreak(habit.completedDates);

  return `
    <article class="habit-card ${completed ? "is-complete" : ""}">
      <div class="habit-card-top">
        <div class="habit-emoji" aria-hidden="true">${habit.emoji}</div>
        <button class="delete-btn" type="button" data-action="delete" data-id="${habit.id}" aria-label="Delete ${safeName}" title="Delete habit">✕</button>
      </div>
      <h3 class="habit-name">${safeName}</h3>
      <p class="habit-status">${completed ? "✓ Completed today" : "A little progress every day"}</p>
      <p class="habit-streak">🔥 ${streak} day streak</p>
      <button class="btn complete-btn ${completed ? "completed-btn" : ""}" type="button" data-action="toggle" data-id="${habit.id}" aria-pressed="${completed}">
        ${completed ? "Completed ✓" : "Complete today"}
      </button>
    </article>`;
}

function updateSummary() {
  const completedCount = habits.filter(habit => habit.completedDates.includes(getToday())).length;
  const total = habits.length;
  const percentage = total === 0 ? 0 : Math.round((completedCount / total) * 100);
  doneTodayElement.textContent = `${completedCount}/${total}`;
  totalHabitsElement.textContent = String(total);
  progressPercentElement.textContent = `${percentage}%`;
}

function renderHabits() {
  if (habits.length === 0) {
    habitList.innerHTML = `
      <div class="empty-state">
        <div class="empty-icon" aria-hidden="true">🌱</div>
        <h3>No habits yet</h3>
        <p>Add your first habit above and start building a routine.</p>
      </div>`;
  } else {
    habitList.innerHTML = habits.map(createHabitCard).join("");
  }
  updateSummary();
}

function showMessage(message, type = "success") {
  formMessage.textContent = message;
  formMessage.className = `form-message ${type}`;
}

function addHabit(name) {
  const cleanName = name.trim().replace(/\s+/g, " ");
  if (!cleanName) {
    showMessage("Please enter a habit name before adding it.", "error");
    habitInput.focus();
    return;
  }

  const alreadyExists = habits.some(habit => habit.name.toLocaleLowerCase() === cleanName.toLocaleLowerCase());
  if (alreadyExists) {
    showMessage("That habit already exists. Try a different name.", "error");
    habitInput.focus();
    return;
  }

  const nextId = habits.length ? Math.max(...habits.map(habit => habit.id)) + 1 : 1;
  habits.push({ id: nextId, name: cleanName, emoji: selectedEmoji, completedDates: [] });
  saveHabits();
  renderHabits();
  habitForm.reset();
  habitInput.focus();
  showMessage(`“${cleanName}” was added!`, "success");
}

function toggleHabit(id) {
  const habit = habits.find(item => item.id === id);
  if (!habit) return;

  const today = getToday();
  if (habit.completedDates.includes(today)) {
    habit.completedDates = habit.completedDates.filter(date => date !== today);
  } else {
    habit.completedDates.push(today);
  }
  saveHabits();
  renderHabits();
}

function deleteHabit(id) {
  const habit = habits.find(item => item.id === id);
  if (!habit) return;
  if (!window.confirm(`Delete “${habit.name}”?`)) return;

  habits = habits.filter(item => item.id !== id);
  saveHabits();
  renderHabits();
  showMessage("Habit deleted.", "success");
}

habitForm.addEventListener("submit", event => {
  event.preventDefault();
  addHabit(habitInput.value);
});

habitList.addEventListener("click", event => {
  const button = event.target.closest("button[data-action]");
  if (!button) return;
  const id = Number(button.dataset.id);
  if (button.dataset.action === "toggle") toggleHabit(id);
  if (button.dataset.action === "delete") deleteHabit(id);
});

document.querySelectorAll(".emoji-choice").forEach(button => {
  button.addEventListener("click", () => {
    selectedEmoji = button.dataset.emoji;
    document.querySelectorAll(".emoji-choice").forEach(choice => {
      const isSelected = choice === button;
      choice.classList.toggle("selected", isSelected);
      choice.setAttribute("aria-pressed", String(isSelected));
    });
  });
});

async function loadDailyQuote() {
  quoteTextElement.textContent = "Loading...";
  quoteAuthorElement.textContent = "";
  const fallbackQuotes = [
    { quote: "Great things are done by a series of small things brought together.", author: "Vincent van Gogh" },
    { quote: "It always seems impossible until it's done.", author: "Nelson Mandela" },
    { quote: "Success is the sum of small efforts, repeated day in and day out.", author: "Robert Collier" }
  ];

  try {
    const response = await fetch("https://dummyjson.com/quotes/random");
    if (!response.ok) throw new Error(`Quote request failed: ${response.status}`);
    const data = await response.json();
    if (!data.quote || !data.author) throw new Error("Quote response was incomplete");
    quoteTextElement.textContent = `“${data.quote}”`;
    quoteAuthorElement.textContent = `— ${data.author}`;
  } catch (error) {
    console.warn("Could not fetch a daily quote. Showing a saved quote instead.", error);
    const quote = fallbackQuotes[Math.floor(Math.random() * fallbackQuotes.length)];
    quoteTextElement.textContent = `“${quote.quote}”`;
    quoteAuthorElement.textContent = `— ${quote.author}`;
  }
}

function showTodayDate() {
  todayDateElement.textContent = new Date().toLocaleDateString(undefined, {
    weekday: "long", day: "numeric", month: "long"
  });
}

showTodayDate();
renderHabits();
loadDailyQuote();
