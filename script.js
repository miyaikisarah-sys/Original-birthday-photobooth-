// ==========================
// Get HTML elements
// ==========================

const flash = document.getElementById("flash");
const downloadButton = document.getElementById("downloadButton");
const startButton = document.getElementById("startButton");
const captureButton = document.getElementById("captureButton");

const video = document.getElementById("camera");
const canvas = document.getElementById("canvas");
const context = canvas.getContext("2d");

const countdown = document.getElementById("countdown");

const stripCanvas = document.getElementById("photoStripCanvas");
const stripContext = stripCanvas.getContext("2d");


// Store the 4 photos
let photos = [];


// ==========================
// Start Camera
// ==========================

async function startCamera() {

    try {

        const stream = await navigator.mediaDevices.getUserMedia({
            video: true,
            audio: false
        });

        video.srcObject = stream;

        video.play();

        console.log("Camera started!");

    } catch (error) {

        console.error("Camera error:", error);

        alert("Camera could not start: " + error.message);

    }

}


// ==========================
// Countdown
// ==========================

async function doCountdown(photoNumber) {

    for (let i = 3; i >= 1; i--) {

        countdown.textContent = `${photoNumber}/4   ${i}`;

        await new Promise(resolve => setTimeout(resolve, 1000));

    }

    countdown.textContent = "📸";

    await new Promise(resolve => setTimeout(resolve, 400));

}


// ==========================
// Capture One Photo
// ==========================

function capturePhoto() {

    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    context.drawImage(video, 0, 0);

    return canvas.toDataURL("image/png");

}


// ==========================
// Draw Final Photo Strip
// ==========================

async function drawPhotoStrip() {

    stripCanvas.width = 360;
    stripCanvas.height = 1220;

    // Background

    stripContext.fillStyle = "white";
    stripContext.fillRect(0, 0, 360, 1220);

    // Title

    stripContext.fillStyle = "black";
    stripContext.font = "24px Arial";
    stripContext.textAlign = "center";

   stripContext.font = "20px Arial";
   
   stripContext.fillText("🎂", 40, 40);
stripContext.fillText("🍋‍🟩", 320, 40);

stripContext.fillText(
    "🎉 Kate's Birthday Booth 🎉",
    180,
    45
);

    let y = 80;

    // Draw each photo

    for (const imageData of photos) {

        const img = new Image();

        await new Promise(resolve => {

            img.onload = () => {

                stripContext.drawImage(
                    img,
                    30,
                    y,
                    300,
                    200
                );

                resolve();

            };

            img.src = imageData;

        });

        y += 230;

    }

    // Date

    stripContext.font = "20px Arial";

    stripContext.fillText(
        new Date().toLocaleDateString(),
        180,
        1180
    );

}

// ==========================
// Camera Flash
// ==========================

async function cameraFlash() {

    flash.style.opacity = "1";

    await new Promise(resolve => setTimeout(resolve, 120));

    flash.style.opacity = "0";

}
// ==========================
// Take 4 Photos
// ==========================

async function takePhotoBoothPictures() {

    photos = [];

    for (let i = 1; i <= 4; i++) {

        await doCountdown(i);

        await cameraFlash();

        const photo = capturePhoto();

        photos.push(photo);

        await new Promise(resolve => setTimeout(resolve, 700));

    }

    countdown.textContent = "Done! 🎉";

    await drawPhotoStrip();

    downloadButton.disabled = false;

}


// ==========================
// Buttons
// ==========================

startButton.addEventListener("click", startCamera);

captureButton.addEventListener("click", takePhotoBoothPictures);
downloadButton.addEventListener("click", downloadPhotoStrip);
function downloadPhotoStrip() {

    const link = document.createElement("a");

    link.download = "Kate-Birthday-PhotoBooth.png";

    link.href = stripCanvas.toDataURL("image/png");

    link.click();

}