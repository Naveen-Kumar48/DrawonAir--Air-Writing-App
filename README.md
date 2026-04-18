# DrawonAir - Air Writing App ✋✨

DrawonAir is an interactive web application that lets you sketch and write in the air using just your webcam and hand gestures. Powered by **MediaPipe Hands**, this app tracks your hand movements in real-time, allowing for a magical, touch-free drawing experience right from your browser.

## 🚀 Features

* **Pinch-to-Draw Mechanism:** Highly precise drawing activated by pinching your index finger and thumb together.
* **Hover State:** Separate your fingers to move the digital cursor without leaving a trail.
* **Open Palm to Clear:** Magical gesture detection! Simply raise an open palm (all four fingers up) to instantly clear the canvas with a burst of confetti.
* **Color Selection:** Choose from multiple brush colors via the sleek, floating navigation bar.
* **Modern UI:** Features a frosted-glass (glassmorphism) toolbar floating directly over the responsive, mirrored HD webcam feed.
* **Visual Feedback:** Dynamic cursors and real-time status badges let you know exactly what the AI is seeing.

## 🛠️ Tech Stack

* **Frontend:** HTML5, CSS3, Vanilla JavaScript (ESM)
* **Computer Vision / AI:** Google MediaPipe Hands
* **Build Tool:** Vite (for lightning-fast Hot Module Replacement and optimized building)
* **Extras:** `canvas-confetti` for delightfully fun interactions

## 💻 Getting Started

Follow these instructions to run the project on your local machine.

### Prerequisites
* [Node.js](https://nodejs.org/) installed (v16+ recommended).
* A working webcam.
* A modern web browser (Google Chrome or Microsoft Edge recommended for best MediaPipe performance).

### Installation

1. **Navigate to the project folder** in your terminal:
   ```bash
   cd DrawonAir
   ```

2. **Install the dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. **Open in Browser:** 
   Click the `http://localhost:5173/` (or similar) link provided in your terminal.

## 🎮 How to Use

1. **Allow Camera Access:** When the browser prompts you, click "Allow" so the AI can see your hand.
2. **Wait for Initialization:** The top floating badge will read "Loading AI Models..." and then switch to **"🖐️ SHOW HAND TO START"**.
3. **Bring Your Hand into View:**
   * **To Hover:** Keep your hand open. The cursor is a hollow white ring.
   * **To Draw:** Pinch your **Index Finger** and **Thumb** together. The badge will change to **"✍️ DRAWING"** and paint will appear.
   * **To Change Color:** Click any of the color circles in the floating navbar at the top.
   * **To Clear Canvas:** Either click the "Clear Canvas" button OR simply hold your hand completely open (Open Palm gesture) for a moment.

## 📝 License
This project is open-source and available under the ISC License.
