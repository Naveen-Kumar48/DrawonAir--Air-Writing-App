# DrawonAir

## Overview

DrawonAir is a web-based application that enables gesture-based drawing and sketch recognition using computer vision. The application leverages MediaPipe Hands technology to track hand movements in real-time, providing a touchless interface for digital canvas interaction through a standard webcam.

## Features

- **Gesture Recognition:** Pinch gesture detection for drawing activation
- **Cursor State Management:** Separate finger states for hover and draw modes
- **Canvas Control:** Open palm recognition for canvas clearing
- **Color Palette:** Multiple brush color options via floating navigation interface
- **Responsive Design:** Glassmorphism-based UI with integrated webcam feed
- **Real-time Feedback:** Status indicators and visual cursor representation

## Technology Stack

- **Frontend:** HTML5, CSS3, JavaScript (ECMAScript Modules)
- **Computer Vision:** Google MediaPipe Hands
- **Build Tool:** Vite
- **Dependencies:** canvas-confetti library

## System Requirements

- Node.js 16.0 or higher
- Webcam with minimum 720p resolution
- Modern web browser (Chrome 90+ or Edge 90+ recommended)
- Stable internet connection for initial model loading

## Installation

1. Clone or download the project repository
2. Navigate to the project directory:
   ```bash
   cd DrawonAir
   ```
3. Install project dependencies:
   ```bash
   npm install
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```
5. Open the provided local URL in your web browser (typically `http://localhost:5173/`)

## Usage

### Initial Setup

1. Grant camera permissions when prompted by the browser
2. Await model initialization (indicated by status badge)
3. Position hand within camera frame

### Interaction Modes

| Gesture | Action | Result |
|---------|--------|--------|
| Open Hand | Hover | Cursor repositioning without mark |
| Pinched Fingers (Index + Thumb) | Draw | Canvas marking with active color |
| Full Open Palm | Clear | Canvas reset with visual feedback |
| Color Selection | Click | Active color change |

## Project Structure

```
DrawonAir/
├── index.html
├── main.js
├── style.css
├── package.json
└── README.md
```

## Browser Compatibility

Tested and optimized for:
- Google Chrome 90+
- Microsoft Edge 90+
- Safari 14+

## Developer

**Naveen Kumar** - Full-stack development, computer vision integration, and UI/UX design

## License

ISC License
