import confetti from "canvas-confetti";

console.log("DrawonAir: Starting Stage 3 & 4 (Advanced Interactions & Integration)...");

// Use global objects injected by the CDN scripts in index.html
const Hands = window.Hands;

const video = document.getElementById('webcam');
const canvasElement = document.getElementById('output_canvas');
const canvasCtx = canvasElement.getContext('2d');
const modeBadge = document.getElementById('mode-badge');
const vidContainer = document.getElementById('vid-container');
const clearBtn = document.getElementById('clear-btn');
const swatches = document.querySelectorAll('.color-swatch');

let hands;
let drawing = false;
let lastPoint = null;
let currentColor = "white";
let currentPoints = []; // Current line being drawn
const allLines = []; // Array of arrays of points
let lastClearTime = 0; // Cooldown to prevent multiple clears

// UI Interactions
clearBtn.addEventListener('click', clearCanvas);

swatches.forEach(swatch => {
    swatch.addEventListener('click', () => {
        swatches.forEach(s => s.classList.remove('active'));
        swatch.classList.add('active');
        currentColor = swatch.dataset.color;
    });
});

function clearCanvas() {
    allLines.length = 0;
    currentPoints = [];
    lastPoint = null;
    canvasCtx.clearRect(0, 0, canvasElement.width, canvasElement.height);
    confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
    });
}

function calculateDistance(p1, p2) {
    return Math.sqrt(Math.pow(p1.x - p2.x, 2) + Math.pow(p1.y - p2.y, 2));
}

async function setupWebcam() {
    try {
        const stream = await navigator.mediaDevices.getUserMedia({
            video: { width: { ideal: 1280 }, height: { ideal: 720 } }
        });
        video.srcObject = stream;
        return new Promise((resolve) => {
            video.onloadedmetadata = () => {
                canvasElement.width = video.videoWidth;
                canvasElement.height = video.videoHeight;
                resolve(video);
            };
        });
    } catch (err) {
        console.error("Webcam access denied:", err);
        modeBadge.innerText = "Error - Webcam access denied";
        throw err;
    }
}

function onResults(results) {
    canvasCtx.save();
    canvasCtx.clearRect(0, 0, canvasElement.width, canvasElement.height);
    
    if (results.multiHandLandmarks && results.multiHandLandmarks.length > 0) {
        const landmarks = results.multiHandLandmarks[0];
        
        // Landmark IDs: 8 = Index Tip, 4 = Thumb Tip, 12 = Middle Tip
        const indexTip = landmarks[8];
        const thumbTip = landmarks[4];
        const middleTip = landmarks[12];
        
        const x = indexTip.x * canvasElement.width;
        const y = indexTip.y * canvasElement.height;

        // ADVANCED GESTURE: Pinch to Draw
        // Calculate distance between thumb and index
        const dist = calculateDistance(indexTip, thumbTip);
        const isPinching = dist < 0.05; // Threshold for pinch

        // ADVANCED GESTURE: Palm open to Clear (Simple check)
        // Hand open: all 4 fingers extended without pinching
        const isPalmOpen = landmarks[8].y < landmarks[5].y && 
                           landmarks[12].y < landmarks[9].y && 
                           landmarks[16].y < landmarks[13].y &&
                           landmarks[20].y < landmarks[17].y && 
                           !isPinching;

        const now = Date.now();
        // If palm is open and at least 2 seconds have passed since last clear, clear it.
        if (isPalmOpen && (now - lastClearTime > 2000)) {
            clearCanvas();
            lastClearTime = now;
            modeBadge.innerText = "✨ CANVAS CLEARED";
            return; // Skip drawing logic this frame when clearing
        }

        drawing = isPinching;

        if (drawing) {
            modeBadge.innerText = "✍️ DRAWING";
            modeBadge.classList.add('drawing');
            vidContainer.classList.add('is-drawing');

            const currentPoint = { x, y, color: currentColor };
            currentPoints.push(currentPoint);
            lastPoint = currentPoint;
        } else {
            modeBadge.innerText = "🖐️ HOVERING (Pinch to draw)";
            modeBadge.classList.remove('drawing');
            vidContainer.classList.remove('is-drawing');

            if (currentPoints.length > 0) {
                allLines.push([...currentPoints]);
                currentPoints = [];
            }
            lastPoint = null;
        }

        // Draw pointer
        canvasCtx.beginPath();
        if (drawing) {
            canvasCtx.fillStyle = currentColor;
            canvasCtx.shadowColor = currentColor;
            canvasCtx.shadowBlur = 10;
            canvasCtx.arc(x, y, 10, 0, 2 * Math.PI);
            canvasCtx.fill();
        } else {
            canvasCtx.fillStyle = "rgba(255, 255, 255, 0.2)";
            canvasCtx.strokeStyle = "white";
            canvasCtx.lineWidth = 2;
            canvasCtx.shadowBlur = 0;
            canvasCtx.arc(x, y, 14, 0, 2 * Math.PI);
            canvasCtx.fill();
            canvasCtx.stroke();
        }
    } else {
        modeBadge.innerText = "🔍 No hands detected...";
        modeBadge.classList.remove('drawing');
        vidContainer.classList.remove('is-drawing');

        if (currentPoints.length > 0) {
            allLines.push([...currentPoints]);
            currentPoints = [];
        }
        lastPoint = null;
    }

    canvasCtx.shadowBlur = 0; // reset shadow for performance

    // Draw all stored lines
    allLines.forEach(line => {
        if (line.length < 2) return;
        canvasCtx.beginPath();
        canvasCtx.strokeStyle = line[0].color;
        canvasCtx.lineWidth = 5;
        canvasCtx.lineCap = "round";
        canvasCtx.moveTo(line[0].x, line[0].y);
        for (let i = 1; i < line.length; i++) {
            canvasCtx.lineTo(line[i].x, line[i].y);
        }
        canvasCtx.stroke();
    });

    // Draw current active line
    if (currentPoints.length > 1) {
        canvasCtx.beginPath();
        canvasCtx.strokeStyle = currentColor;
        canvasCtx.lineWidth = 5;
        canvasCtx.lineCap = "round";
        canvasCtx.moveTo(currentPoints[0].x, currentPoints[0].y);
        for (let i = 1; i < currentPoints.length; i++) {
            canvasCtx.lineTo(currentPoints[i].x, currentPoints[i].y);
        }
        canvasCtx.stroke();
    }
    
    canvasCtx.restore();
}

async function initMediaPipe() {
    hands = new Hands({
        locateFile: (file) => {
            return `https://cdn.jsdelivr.net/npm/@mediapipe/hands/${file}`;
        }
    });

    hands.setOptions({
        maxNumHands: 1,
        modelComplexity: 1,
        minDetectionConfidence: 0.7,
        minTrackingConfidence: 0.7
    });

    hands.onResults(onResults);

    modeBadge.innerText = "Loading AI Models...";
    
    const sendFrames = async () => {
        if (!video.paused && !video.ended) {
            try {
                await hands.send({ image: video });
            } catch (e) {
                console.error("Frame processing error", e);
            }
        }
        requestAnimationFrame(sendFrames);
    };

    setupWebcam().then(() => {
        modeBadge.innerText = "🖐️ SHOW HAND TO START";
        sendFrames();
    });
}

initMediaPipe();


