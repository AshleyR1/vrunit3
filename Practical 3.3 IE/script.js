let maze = [
 "xoooo----ooooooooooooooooooox",
 "x--------x------------------x",
 "x--------x------------------x",
 "x----------oo-o-------------x",
 "x----------T----------------x",
 "xoooooooooooooooo-----------x",
 "x---------------x-----------x",
 "x---------------x-----------x",
 "x---------T-----x-----------x",
 "x---------------x-----------x",
 "x--o-o-o---------oooooooo---x",
 "x-------x---------------x---x",
 "x--T----x------o-o-o-oo-x---x",
 "x-------x-------------------x",
 "xoooooooo-------ooooooooo---x",
 "x----x---------x------------x",
 "x----x---------x------T-----x",
 "x----x---------x------------x",
 "xooo-x-------ooooooooooooooox",
 "x----------------x----------x",
 "x----------------x----------x",
 "x----------------x----------x",
 "xooooooooooooo-------ooooooox",

];

/* Challenge 2
   Add appropriate classes to use as objects in your map.  Choose characters to represent these objects and position them on the map.   In Challenge 5 and 6, you will generate the map using the character representation of the objects you chose to place in the world. Get Creative!
*/

let scene;

window.addEventListener("DOMContentLoaded",function() {
  scene = document.querySelector("a-scene");
  for(let r = 0; r < maze.length; r++){
    /* Challenge 3
      Choose a technique to traverse the each character in the string.
    */ 
 let row = maze[r];
    let cols = row.split("");
    for(let c = 0; c < cols.length; c++){
      if(cols[c] == "x"){
        new Block(c,1,r)
      }
      else if(cols[c] == "T"){
        new scarecrow(c,1,r);
      }else if(cols[c]=="o"){
        new wall(c,1,r)
      }

  }
  }
})