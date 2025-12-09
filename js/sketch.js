let myFont;
let colorpicker=document.getElementById("colorpicker");
function preload() {
  myFont=loadFont("../font/ClashDisplay-Regular.otf");
}
function setup() {
  var c = createCanvas(500, 500);
  c.parent("canvasWrapper");
}
function draw() {
  background(colorpicker.value);
    textAlign(CENTER);
    textSize(90);
    textFont(myFont);
    text("Bon día", width/2, height/2);
  } 