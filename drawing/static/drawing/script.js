
const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

let startX, startY;
let drawing = false;

// Mouse button pressed
canvas.addEventListener("mousedown", function(event) {

    const rect = canvas.getBoundingClientRect();

    startX = event.clientX - rect.left;
    startY = event.clientY - rect.top;

    drawing = true;
});

// Mouse button released
canvas.addEventListener("mouseup", function(event) {

    if (!drawing) return;

    const rect = canvas.getBoundingClientRect();

    let endX = event.clientX - rect.left;
    let endY = event.clientY - rect.top;

    drawing = false;

    const shape = document.getElementById("shape").value;

    ctx.strokeStyle = "blue";
    ctx.lineWidth = 3;

    if (shape === "line") {

        ctx.beginPath();
        ctx.moveTo(startX, startY);
        ctx.lineTo(endX, endY);
        ctx.stroke();

    }

    else if (shape === "rectangle") {

        ctx.strokeRect(
            startX,
            startY,
            endX - startX,
            endY - startY
        );

    }

    else if (shape === "circle") {

        let radius = Math.sqrt(
            Math.pow(endX - startX, 2) +
            Math.pow(endY - startY, 2)
        );

        ctx.beginPath();
        ctx.arc(startX, startY, radius, 0, 2 * Math.PI);
        ctx.stroke();

    }
});

// Clear canvas
function clearCanvas() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
}
