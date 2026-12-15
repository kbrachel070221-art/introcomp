let data =[10, 12, 3, 9, 28, 1, 47 ]
let words = ["Day1", "Day2", "Day3", "Day4", "Day5","Day6","Day7"];

console.log(data);

function setup() {
  createCanvas(windowWidth, 500);
  background(255);
  noFill();
  stroke(20);
  strokeWeight(2);
  textSize(24)

  let minvalue= min(data);
  let maxvalue= max(data)

  for (let k = 0; k< data.length; k++){
    
  let offsetX = k * 280;
  console.log("outer loop, k =", k);

for (let n = 0; n < data[k]; n++){
  let t = n * 1000 + k * 100;
    console.log("middle loop, n =", n);

  
    beginShape();
    for (let i = 0; i < 100; i++) {   // inner loop: points in one tangle
      let x = map(noise(t), 0, 1, 50, 400) +offsetX;
      //map(value, fromLow, fromHigh, toLow, toHigh)
      let y = map(noise(t + 100), 0, 1, 50, 380);
      splineVertex(x, y);
      t += 0.02;
    }
    endShape();
  }
}
}


function draw() {

  for (let i = 0; i < words.length; i++) {
    // Calculate a different Y position for each item
    let xPos = 170 + i * 280; 
    
    text(words[i], xPos, 400 );
  }
}
