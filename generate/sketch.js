let titleInput;
let subInput;


// Array that will store all background images
let rooms = [];

// Background filenames
let roomFiles = [
  "bg1.PNG",
  "bg2.PNG",
  "bg3.JPG",
  "bg4.JPG",
  "bg5.PNG",
  "bg6.PNG",
];

// Array that will store all object images
let objects = [];



// All object filenames
let objectFiles = [


  "t1.PNG",
  "t3.PNG",

  "h10.PNG",
  "h11.PNG",

  "v1.PNG",
  "v2.PNG",
  "v4.PNG",
  "v5.PNG",
  "v7.PNG",


  "h5.PNG",
  "h8.PNG",
   "h1.PNG",
  "h4.PNG",
   "h6.PNG",

  "t2.PNG",
  "t4.PNG",

 
  "v8.PNG",
  "v9.PNG",
  "v2.PNG",
  "v4.PNG",

  
  



];


async function setup() {
  createCanvas(500, 500);


  titleInput = createInput("type here");
subInput = createInput("you can also type here");

  //load background files
  rooms = await Promise.all(
  roomFiles.map(file => loadImage(file))
);

  // Load all object images at the same time
  objects = await Promise.all(
    objectFiles.map(file => loadImage(file))
  );

  // Run draw() only once
  noLoop();
}


function draw() {
  background(0)
 
  //draw the rooms
   // Random transparency for the background
  tint(255, random(100, 200));
  image(random(rooms), 0, 0, width, height);
  noTint();


  // Go through every object
  for (let i = 0; i < objects.length; i++) {

    // Get the current image
    let img = objects[i];

    // Choose a random position
    let x = random(300, 600);
    let y = random(height);


  tint(255, random(25, 200));    // h and v images get transparent


    // Save drawing settings
    push();

    // Move to the random position
    translate(x, y);


    // Draw the image from its center
    image(
      img,
      -img.width / 2,
      -img.height / 2
    );


    // Restore drawing settings
    pop();
  }

   // ----- TEXT -----
let title = titleInput.value();
let sub = subInput.value();

  // Random starting point for both lines
  let x = random(20, width / 2);
  let y = random(50, height - 100);


  fill(255, 0, 0);            //red text
  noStroke();     
  textAlign(LEFT, TOP); // x, y = top-left corner of the text


// Big title
  textSize(60);
  text(title.toUpperCase(), x, y);

// Subtitle
  textSize(20);
  text(sub.toLowerCase(), x, y + 65);
  

  
}


// Create a new composition when mouse is pressed
function mousePressed() {
  if (mouseX >= 0 && mouseX <= width && mouseY >= 0 && mouseY <= height) {
    redraw();
  }
}