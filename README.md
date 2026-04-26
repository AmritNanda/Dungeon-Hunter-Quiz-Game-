# Dungeon Hunter 🐉

Welcome to **Dungeon Hunter**, an epic, high-fantasy quiz game built with React and Vite! 

Dive into a deep dungeon full of treacherous lore and mind-bending questions, challenging your knowledge as you descend through progressively harder tiers. Can you reach the final depth and unlock the Secret Dungeon?

![Dungeon Hunter Theme](https://img.shields.io/badge/Theme-High%20Fantasy-darkred) ![React](https://img.shields.io/badge/Made%20with-React-61dafb?logo=react&logoColor=black) ![Vite](https://img.shields.io/badge/Bundler-Vite-646CFF?logo=vite&logoColor=white)

---

## 📖 Overview

Dungeon Hunter is an interactive web-based progressive quiz platform. Players start from the entry point and must endure intense rapid-fire questioning to clear chambers and successfully reach newer depths.

### Key Features

*   **Progressive Difficulties:** Multiple Tiers, each representing a "Depth" in the dungeon.
*   **Immersive High-Fantasy UI:** Themed using sleek, dark-mode animations and particle bursts to mimic magic and intense combat.
*   **Integrated Lore & Combat Mechanics:** Scoring system designed to represent power. Reach out past normal limits to experience unique animations (e.g., breaking the score meter).
*   **Audio & Haptic Feedback:** Cohesive sound design through different levels, intense background tracks, and satisfying interaction sounds.
*   **Performance First:** Built using React and Vite, ensuring extremely fast load times and optimized rendering.

---

## 🛠️ Customization

Dungeon Hunter is fully customizable! You can easily make it your own by modifying the question set.

1.  Navigate to `src/constants/questions.js`.
2.  Update the `QUESTIONS` array with your own categories, questions, and options.
3.  **Boom!** You have your own uniquely themed high-fantasy quiz.

Enjoy crafting your own dungeon challenges!

---

## 🗂️ Directory Tree

Here is the structural layout of the project.

```text
DungeonHunter_Final/
├── index.html                   # Entry HTML file
├── package.json                 # Project dependencies and scripts
├── package-lock.json            # Dependency tree lockfile
├── vite.config.js               # Vite bundler configurations
├── generate_questions.py        # Python script to procedurally generate questions
├── merge_tiers.cjs              # Script to merge question tiers
│
└── src/                         # Main source code directory
    ├── main.jsx                 # React root rendering
    ├── App.jsx                  # Main application wrapper and state manager
    ├── index.css                # Global styles and high-fantasy theme definitions
    │
    ├── components/              # Reusable React components
    │   ├── DragonAnimation.jsx  # Dragon animation sequence 
    │   ├── DungeonEntryScreen.jsx # Welcome / Entry screen
    │   ├── DungeonHunterIntro.jsx # Lore / Intro cinematic screen
    │   ├── ErrorBoundary.jsx    # General error handling wrapper
    │   ├── LevelTransition.jsx  # Cutscene transitions between dungeon depths
    │   ├── LoadingScreen.jsx    # Async resource loading view
    │   ├── LogoLetter.jsx       # Individual letter animations for headers
    │   ├── ParticleBurst.jsx    # Magic / Action visual particle effects
    │   ├── QuizScreen.jsx       # Core mechanics: Question & Answer interface
    │   ├── ResultsScreen.jsx    # Final score breakdown and ascension summary
    │   ├── RulesScreen.jsx      # Rules presentation before starting
    │   ├── ScoreMeter.jsx       # Dynamic visual gauge tracking power/score
    │   └── SplashScreen.jsx     # Initial app launch splash screen
    │
    ├── constants/               # Static configurations and data
    │   ├── questions.js         # Giant registry of all Dungeon chambers/questions
    │   └── tiers.js             # Configuration for levels, thresholds, and depth
    │
    ├── utils/                   # Helper functions
    │   └── audio.js             # Intelligent audio management and queuing 
    │
    └── assets/                  # Media library
        ├── audio/               # SFX and background music
        ├── generated/           # Assets generated dynamically or through scripts
        └── video/               # Cinematic and animated video assets
```

---

## 🛠️ Installation & Setup

Want to run Dungeon Hunter on your local machine?

1.  **Clone the Repository**
    ```bash
    git clone https://github.com/AmritNanda/Dungeon-Hunter-Quiz-Game-.git
    cd Dungeon-Hunter-Quiz-Game-
    ```

2.  **Install Dependencies**
    Using npm:
    ```bash
    npm install
    ```

3.  **Run the Development Server**
    ```bash
    npm run dev
    ```
    This will start the local Vite server. Open the URL provided in your terminal (typically `http://localhost:5173/`).

4.  **Building for Production**
    ```bash
    npm run build
    ```
    The production-ready static files will be placed in the `dist` directory.

---

## 🎨 Tech Stack

*   **Framework:** React 18
*   **Build Tool:** Vite
*   **Styling:** Vanilla CSS (Immersive Theming)
*   **Animations:** Anime.js & CSS Keyframes

---

## 💡 How to Play

1.  **Start:** Launch the app and clear the Splash and Rules screens.
2.  **Answer:** You will be placed in a rapid-fire quiz scenario. Click on the correct choices before time or limits expire.
3.  **Survive:** Complete all 40 chambers to overcome the 4 core depths.
4.  **Ascend:** Break the conventional score bounds for a chance at high-fantasy *Ascension*.

_Happy Hunting!_
