// global variables
  let posX,posY,d;
  

function setup() {
  // Create a canvas that fills the entire browser window
  createCanvas(windowWidth, windowHeight);

 

  //assign variables
  posX = width/2;
  posY = height/2;
  d = 100;


  
}

function draw() {
  background(231,84,40,3); 
  noStroke(); 
  fill(random(50));
  circle(posX, posY, d);

  posX += 0.5;

}
