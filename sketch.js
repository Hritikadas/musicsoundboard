let width = window.innerWidth;
let height = window.innerHeight;

let buttons = [];

// Sound variables (using valid JavaScript variable names)
let carPlasticWheels;
let clockworkMechanism;
let gameNotification;
let gameSpinJump;
let robotAlert;
let squeakyToyHits;
let waterBubble;
let whistleToy;
let whistlerBirdSound;

function preload() {
  // Load all sounds in preload for better reliability
  carPlasticWheels = loadSound("libraries/car-plastic-wheels-2819.wav");
  clockworkMechanism = loadSound("clockwork-mechanism-sound-2822.wav");
  gameNotification = loadSound("game-notification-253.wav");
  gameSpinJump = loadSound("game-spin-jump-2648.wav");
  robotAlert = loadSound("robot-alert-2815.wav");
  squeakyToyHits = loadSound("squeaky-toy-hits-2813.wav");
  waterBubble = loadSound("water-bubble-1317.wav");
  whistleToy = loadSound("whistle-toy-2647.wav");
  whistlerBirdSound = loadSound("whistler-bird-sound-18.wav");
}

function setup() {
  canvas = createCanvas(width, height);

  // Create 9 smaller circular buttons in a 3x3 grid with proper spacing
  let buttonSize = 120; // Smaller diameter for cylindrical buttons
  let spacing = 80; // Increased spacing between buttons
  let startX = (width - (3 * buttonSize + 2 * spacing)) / 2;
  let startY = (height - (3 * buttonSize + 2 * spacing)) / 2 + 60; // Extra space for title

  // Row 1
  buttons.push(new Button(startX, startY, buttonSize, buttonSize,
    color(226, 132, 19), color(244, 190, 124), carPlasticWheels, "Car"));
  buttons.push(new Button(startX + buttonSize + spacing, startY, buttonSize, buttonSize,
    color(0, 159, 183), color(153, 241, 255), clockworkMechanism, "Clockwork"));
  buttons.push(new Button(startX + 2 * (buttonSize + spacing), startY, buttonSize, buttonSize,
    color(145, 145, 233), color(204, 204, 245), gameNotification, "Notification"));

  // Row 2
  buttons.push(new Button(startX, startY + buttonSize + spacing, buttonSize, buttonSize,
    color(205, 92, 92), color(240, 128, 128), gameSpinJump, "Spin Jump"));
  buttons.push(new Button(startX + buttonSize + spacing, startY + buttonSize + spacing, buttonSize, buttonSize,
    color(72, 209, 204), color(175, 238, 238), robotAlert, "Robot"));
  buttons.push(new Button(startX + 2 * (buttonSize + spacing), startY + buttonSize + spacing, buttonSize, buttonSize,
    color(255, 215, 0), color(255, 255, 0), squeakyToyHits, "Squeaky Toy"));

  // Row 3
  buttons.push(new Button(startX, startY + 2 * (buttonSize + spacing), buttonSize, buttonSize,
    color(255, 163, 175), color(255, 214, 220), waterBubble, "Water"));
  buttons.push(new Button(startX + buttonSize + spacing, startY + 2 * (buttonSize + spacing), buttonSize, buttonSize,
    color(143, 45, 86), color(216, 131, 166), whistleToy, "Whistle"));
  buttons.push(new Button(startX + 2 * (buttonSize + spacing), startY + 2 * (buttonSize + spacing), buttonSize, buttonSize,
    color(236, 78, 32), color(234, 162, 133), whistlerBirdSound, "Bird"));
}

function draw() {
  // Enhanced gradient background
  for (let i = 0; i <= height; i++) {
    let inter = map(i, 0, height, 0, 1);
    let c = lerpColor(color(15, 12, 41), color(36, 36, 62), inter);
    stroke(c);
    line(0, i, width, i);
  }
  
  noStroke();

  // Display enhanced title with proper spacing and glow effect
  drawingContext.shadowColor = 'rgba(255, 255, 255, 0.8)';
  drawingContext.shadowBlur = 30;
  
  fill(255, 240);
  textAlign(CENTER);
  textSize(48);
  textStyle(BOLD);
  text("✨ Soundboard ✨", width / 2, 80); // Positioned higher with more space
  
  // Reset shadow
  drawingContext.shadowBlur = 0;

  // Show all buttons
  for (let i = 0; i < buttons.length; i++) {
    buttons[i].show();
  }
}

function mousePressed() {
  // Check if any button was clicked
  for (let i = 0; i < buttons.length; i++) {
    if (buttons[i].contains(mouseX, mouseY)) {
      buttons[i].playSound();
      return;
    }
  }
}

class Button {
  constructor(x, y, w, h, color, accent, sound, label) {
    this.x = x;
    this.y = y;
    this.w = w;
    this.h = h;
    this.color = color;
    this.accent = accent;
    this.sound = sound;
    this.label = label;
    this.pressed = false;
  }

  contains(x, y) {
    // Calculate the center and dimensions of the cylindrical button
    let centerX = this.x + this.w / 2;
    let centerY = this.y + this.h / 2;
    let buttonWidth = this.w * 0.8;
    let buttonHeight = this.h * 0.6;
    
    // Check if point is inside the elliptical button area
    let dx = (x - centerX) / (buttonWidth / 2);
    let dy = (y - centerY) / (buttonHeight / 2);
    
    return (dx * dx + dy * dy) <= 1;
  }

  playSound() {
    if (this.sound) {
      try {
        // Stop sound if already playing
        if (this.sound.isPlaying()) {
          this.sound.stop();
        }
        // Play sound (will work even if not fully loaded)
        this.sound.play();
        this.pressed = true;
        setTimeout(() => {
          this.pressed = false;
        }, 200);
      } catch (error) {
        console.log("Error playing sound:", error);
      }
    }
  }

  show() {
    noStroke();

    // Calculate button center and dimensions
    let centerX = this.x + this.w / 2;
    let centerY = this.y + this.h / 2;
    let buttonWidth = this.w * 0.8;
    let buttonHeight = this.h * 0.6;

    // Create 3D cylindrical effect with multiple layers
    let baseColor = this.pressed ? lerpColor(this.color, color(0), 0.3) : this.color;
    
    // Bottom shadow layer (darkest)
    fill(lerpColor(baseColor, color(0), 0.4));
    ellipse(centerX, centerY + 8, buttonWidth, buttonHeight);
    
    // Main cylinder body
    fill(lerpColor(baseColor, color(0), 0.2));
    ellipse(centerX, centerY + 4, buttonWidth, buttonHeight);
    
    // Top highlight layer
    fill(baseColor);
    ellipse(centerX, centerY, buttonWidth, buttonHeight);
    
    // Top surface with gradient effect
    let gradient = drawingContext.createRadialGradient(
      centerX, centerY - buttonHeight * 0.2, 0,
      centerX, centerY, buttonWidth * 0.4
    );
    
    let highlightColor = lerpColor(baseColor, color(255), 0.3);
    gradient.addColorStop(0, highlightColor.toString());
    gradient.addColorStop(1, baseColor.toString());
    
    drawingContext.fillStyle = gradient;
    drawingContext.beginPath();
    drawingContext.ellipse(centerX, centerY, buttonWidth, buttonHeight, 0, 0, TWO_PI);
    drawingContext.fill();

    // Add subtle rim highlight
    stroke(lerpColor(baseColor, color(255), 0.4));
    strokeWeight(2);
    noFill();
    ellipse(centerX, centerY - 2, buttonWidth * 0.95, buttonHeight * 0.95);
    
    // Add inner shadow for depth
    stroke(lerpColor(baseColor, color(0), 0.3));
    strokeWeight(1);
    ellipse(centerX, centerY + 2, buttonWidth * 0.7, buttonHeight * 0.7);
    
    noStroke();

    // Pressed state effect
    if (this.pressed) {
      fill(255, 100);
      ellipse(centerX, centerY - 4, buttonWidth * 0.5, buttonHeight * 0.5);
    }
  }
}
