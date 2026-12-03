let rnd = (l,u) => Math.floor(Math.random()*(u-l) + l);
let scene;
let rockets=[];


window.addEventListener("DOMContentLoaded",function() {
    scene = document.querySelector("a-scene"); 
 for(let r = -10; r < 10; r += 2)
    for(let c = -10; c < 10; c += 2)
      rockets.push(new Box(r,c))
      




ufo= document.getElementById("ufos")

    loop();
});

function loop(){
    for(let box of boxes){
    box.update();
  }
    window.requestAnimationFrame(loop);
}