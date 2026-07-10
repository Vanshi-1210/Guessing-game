# 🎮 Number Guessing Game

A simple, interactive web-based **Number Guessing Game** built using pure JavaScript, HTML, and CSS. The application prompts the user to set their own difficulty by defining a maximum range, generates a random number, and provides real-time feedback until they guess correctly.

---

## 🚀 Features

* **Dynamic Range Selection:** The user determines the maximum boundary for the guessing pool.
* **Smart Hints:** Provides instant feedback (too small or too large) to help the player narrow down their choices.
* **Quit Control:** Players can exit the loop at any time by typing 'quit'.
* **Clean Logic:** Implemented using fundamental JavaScript structures like while loops, conditional flows, and the Math library.

---

## 🛠️ Technologies Used

* **HTML5:** Basic structural markup.
* **JavaScript (ES6):** Game logic, user prompt handling, and random number generation.

---

## 💻 How the Code Works

The game logic relies on a standard loop that keeps running until the correct answer is found or the user decides to quit:

1. **Setup:** The app requests a maximum number and generates a target using Math.floor() and Math.random().
2. **The Loop:** A while(true) loop captures player guesses via browser prompts.
3. **Validation:** It checks if the input matches the target number, falls short, or exceeds it, updating the prompt text dynamically.

---

## 🏃 How to Run Locally

1. **Clone the repository:**
   git clone [https://github.com/YOUR_GITHUB_USERNAME/guessing-game.git](https://github.com/Vanshi-1210/Guessing-game.git)

2. Navigate to the project folder and open index.html in any modern web browser.

3. Open your browser's developer tools (F12 or Ctrl + Shift + I) and check the **Console** tab to see your success message once you win!

---
