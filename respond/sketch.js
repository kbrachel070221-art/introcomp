/*-------------------------------------------------------------------------------/*
* #File:   Gravity.pde                                                        	  *
* #Author: Daniel Neyai <Daniel.Neyai@gmail.com>                                  *
*                                                                                 *
* ------------------------------------------------------------------------------- *
* ------------------------------------------------------------------------------- *
* Contact info : <Daniel.Neyai@gmail.com> ::  																		*
* Github ::: <https://github.com/LaCroxyy>  								      								*
/*-------------------------------------------------------------------------------*/



// declaration of variables
let word = "EUPHORIA";
let xPos = [];
let yPos = [];
let speed = [];
let xSpeed = [];   // new: sideways drift
let grav = [];     // new: each letter falls a bit differently
let font;
let falling = false;
let glow = 0;
let w = [];          // each letter's width
let landed = [];     // has this letter stopped?
let angle = [];     // how tilted each letter is (0 = standing)
let tipSpeed = [];  // how fast it's tipping
let tipDir = [];    // 1 = tips right, -1 = tips left
let tipping = [];   // is it currently falling over?
let chars = [];   // every letter on screen, in order
let ROWS = 7;     // how many lines of EUPHORIA
let LINE = 0.9;   // space between lines (1 = one text size apart)
let size;
let startSize;
let swell = 0;    // 0 = normal size, 1 = fills the screen
let endSize;


// set up
async function setup() {
  createCanvas(windowWidth, windowHeight); 
   font = await loadFont("BAUHS93.TTF");
 textFont(font);
textSize(100);
let w100 = textWidth(word);   // how wide EUPHORIA is at size 100
startSize = min(100 * (width * 0.5) / w100, (height * 0.8) / (ROWS * LINE));
endSize = 100 * (width * 1.5) / w100;
size = startSize;
textSize(size);
textAlign(CENTER, BASELINE);
resetLetters();      // now it measures at the right size
  background(0); 
 
 

}


// draw function
function draw() {
	
if (mouseIsPressed && !falling) {
  glow = min(glow + 2, 350);
  swell = min(swell + 0.004, 1);   // ← new
} else {
  glow = max(glow - 5, 0);
}
//the overexposure part
if (!falling) {
  size = lerp(startSize, endSize, swell * swell);
  layout();

}

  if (falling && glow === 0) {
  size = lerp(size, startSize, 0.02);   // shrink 5% of the way back each frame
  textSize(size);
  for (let i = 0; i < chars.length; i++) {
    w[i] = textWidth(chars[i]);         // re-measure each letter at the new size
  }
}

background(glow * 0.8);
  textSize(size);
fill(lerpColor(color(150), color(255, 240, 200), glow / 255));
    // outline thickness in pixels
for (let i = 0; i < chars.length; i++) {
  drawLetter(i);

  if (falling && !landed[i]) {

   let floorY = height - 10;

    // 2. move
    speed[i] = speed[i] + grav[i];
    yPos[i] = yPos[i] + speed[i];
    xPos[i] = xPos[i] + xSpeed[i];

    // 3. walls
    let half = w[i] / 2;
    if (xPos[i] < half) {
      xPos[i] = half;
      xSpeed[i] = xSpeed[i] * -0.5;
    }
    if (xPos[i] > width - half) {
      xPos[i] = width - half;
      xSpeed[i] = xSpeed[i] * -0.5;
    }

    // 4. land on the floor or on another letter
    if (yPos[i] > floorY) {
      yPos[i] = floorY;
      speed[i] = speed[i] * -0.4;
      xSpeed[i] = xSpeed[i] * 0.8;
      if (abs(speed[i]) < 2) {
        speed[i] = 0;
        landed[i] = true;
      tipDir[i] = xSpeed[i] >= 0 ? 1 : -1; //fall the way it was sliding
  tipping[i] = random() < 0.75;          // 75%tip over, some stay standing
}
    }
  }           
  if (tipping[i]) {
  // leaning more = falling faster, like real gravity
  tipSpeed[i] = tipSpeed[i] + 0.003 + 0.02 * sin(abs(angle[i]));
  angle[i] = angle[i] + tipSpeed[i] * tipDir[i];

  // hit the floor on its side (90 degrees)
  if (abs(angle[i]) >= HALF_PI) {
    angle[i] = HALF_PI * tipDir[i];
    tipSpeed[i] = tipSpeed[i] * -0.3;      // tiny bounce
    if (abs(tipSpeed[i]) < 0.05) {
      tipSpeed[i] = 0;
      tipping[i] = false;                  // done, lying flat
    }
  }
}
}
  
} // ← draw ends here                    

function mouseReleased() {
  if (falling) return;   // only trigger once
  falling = true;
  for (let i = 0; i < chars.length; i++) {
    xSpeed[i] = random(-3, 3);   // push left or right
    speed[i] = random(-6, -2);   // small pop upward before falling
  }
}


function resetLetters() {//rese
chars = [];
for (let r = 0; r < ROWS; r++) {
  for (let c = 0; c < word.length; c++) {
    chars.push(word[c]);
  }
}
  

  for (let i = 0; i < chars.length; i++) {
   
    speed[i] = 0;
    xSpeed[i] = 0;
    grav[i] = random(0.2, 0.45);    // some fall faster than others
    landed[i] = false;
    angle[i] = 0;
  tipSpeed[i] = 0;
  tipDir[i] = 1;
  tipping[i] = false;
  }
  swell = 0;
size = startSize;
   layout();
}
function keyPressed() {
  if (key === 'r' || key === 'R') {
    resetLetters();
    falling = false;
    glow = 0;
  }
  
}
  function drawLetter(i) {
  push();                                         // save the current drawing setup

  let pivotX = xPos[i] + (w[i] / 2) * tipDir[i];  // bottom corner on the side it tips toward
  translate(pivotX, yPos[i]);                     // move (0,0) to that corner
  rotate(angle[i]);                               // tilt everything around it

  text(chars[i], -(w[i] / 2) * tipDir[i], 0);      // draw the letter back in its spot

  pop();                                          // undo translate + rotate for the next letter
}
function layout() {
  textSize(size);
  let lineH = textSize() * LINE;           // distance between rows
  let capH = textAscent() * 0.8;           // roughly how tall a capital is
  let totalW = textWidth(word);

  for (let r = 0; r < ROWS; r++) {
    let x = width / 2 - totalW / 2;
    let baseline = height / 2 + (r - (ROWS - 1) / 2) * lineH + capH / 2;

    for (let c = 0; c < word.length; c++) {
      let i = r * word.length + c;         // which letter in chars this is
      w[i] = textWidth(word[c]);
      xPos[i] = x + w[i] / 2;
      yPos[i] = baseline;
      x += w[i];
    }
  }
}