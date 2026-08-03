const video = document.getElementById('video');
const tokenDisplay = document.getElementById('tokenCount');

// Function to start video feed
async function startVideo() {
    const stream = await navigator.mediaDevices.getUserMedia({ video: {} });
    video.srcObject = stream;
}

// Load face detection models
async function loadModels() {
    await faceapi.nets.tinyFaceDetector.loadFromUri('/models');
    await faceapi.nets.faceExpressionNet.loadFromUri('/models');
    console.log("Models Loaded");
}

// Detect face expressions
async function detectExpressions() {
    const detections = await faceapi.detectAllFaces(video, new faceapi.TinyFaceDetectorOptions())
        .withFaceExpressions();

    if (detections.length > 0) {
        const expressions = detections[0].expressions;
        let tokens = 0;

        if (expressions.sad > 0.5) {
            tokens = 0;
        } else if (expressions.neutral > 0.5) {
            tokens = 5;
        } else if (expressions.happy > 0.5) {
            tokens = 10;
        }

        tokenDisplay.innerText = tokens;
    }

    setTimeout(detectExpressions, 100);
}

// Initialize everything
startVideo().then(() => {
    loadModels().then(() => {
        setTimeout(detectExpressions, 1000);
    });
});
