function setup() {
createCanvas(600, 600); // Àrea de dibuix és de 600 px de 600 de cada costat.
  //Create an Audio input
  mic= new p5.AudioIn();
  
  //start the Audio Input
  //By default, it does not . connect() (to the computer speakers)
  mic.start();
}
  function draw() {
  let vol = mic.getLevel();
  let h = map(vol, 0.001, 0.7, 0, 200);
    
  print(vol);
  //moviments repetitius
  let canvipetit = sin(frameCount*0.05)*7;//
  let canvimitja = sin(frameCount*0.05)*15;
  //moviment amb ratolí
  let x = mouseX;
  let y = mouseY;
  background(10, 0, 150);
  //cara                                                             fill(90, 81, 252);
  ellipse(x, y, 220, 260);
  //ulls
  fill(255);
  ellipse(x-50, y-35+canvipetit, 80, 45);
  ellipse(x+50, y-35+canvipetit, 80, 45);
  //pupiles
  fill(0,0,0);
  ellipse(x-50, y-35+canvipetit, 18, 22);
  ellipse(x+50, y-35+canvipetit, 18, 22);
  //nas
  fill(random(240), random(240), random(216));

  ellipse(mouseX,mouseY + 70,170,60);
  ellipse(mouseX,mouseY + 30,50,30);
  //boca que reacciona al so
  fill(190, 60, 90);
  arc(x, y+65, 90, 40, 0, PI);
 // cejas
noFill();
stroke(0);
arc(x-45, y-65+canvipetit, 70, 19, PI, 0);
arc(x+40, y-65+canvipetit, 70, 19, PI, 0);

  //cascabel que se mueve con noise
  fill(240, 240, 0);
  let bx = noise(frameCount*0.005)*100;
  let by = noise(frameCount*0.005+10000)*100;
  fill(255, 255, 0);
ellipse(x+130, y+20+sin(frameCount*0.05)*20, 20, 20);

  //Orelles
  fill(90, 81, 252);
  ellipse(x-70, y-120+canvipetit, 80, 50);
ellipse(x+70, y-120+canvipetit, 80, 50);

}
