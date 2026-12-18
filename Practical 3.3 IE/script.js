let maze = [
 "xooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooox",
 "x--------------------------------s--------------x-----------------------------------------x",
 "x-----------------------------------------------x-----------------------------------------x",
 "x--------ooooooooooooooooooooooooooooooooooooooox-----ooooooooooooooooooooooooooo---------x",
 "x--------x-----------------x----------------------------------------------------x---------x",
 "x--------x-----------s-----x-----------------------------------------ooooooo----x---------x",
 "x--------------------------x---------c-------------------------------------x----x----------",
 "x-----------ooooooooooooooox---------------ooooooooooooooooooooooooooooo---x----x----------",
 "x-----------x-------------------------c-------------------x------------x---x----x---r------",
 "x--s-----xoox---------------------------------------------x------------x---x----x----------",
 "x--------x--x----xoooooooooooooooooooooooooooooooooooooooox------------x---x----xooooooooox",
 "x--------x--x----x-------------------------x---------------------------x---x----x---------x",
 "x-----------x----x----xoooooooooooooooooooox-----------oooooooooo------x---x----x---------x",
 "x----------------x----x--------------------------x--------------x------x---x----x---------x",
 "x-------------c-------x--------------c-----------x--------s-----x------x--------x----s----x",
 "x----x---x--ooooox----x--------------------------x--------------x------x--------x---------x",
 "x----x---x--x----x--------xooooooooooooooooooooooo---------------------x--------x---------x",
 "x----x---x--x--s-x--------x--------------------------------------------x--------x---------x",
 "x----x---x--x----x--------x------------------------oooooooooo----------x--------x---------x",
 "x----x---x--x----x----xoooo-------oooooox-------------------x----------x--------x---------x",
 "-----x---x--x----x----x---x-------x-----r--------------c----x----------x------------------x",
 "-----x---x--x----x----x---x-------x---ooooooooooooooooooo---x----------x---------------r--x",
 "-----x---x--x----x----x-----------x---x-----------------x---x----------xoooooooooo--------x",
 "-----x---x--x----x----x-----------x---x-----------------x---x----------x---------x--------x",
 "xoooox---x--x----x----x---oooooooox---x-----x------x--------x----------x----s----x--------x",
 "x--------x--x----x----x---x-------x---x-----x-ccc--x--------x----------x---------x--------x",
 "x--------x--x----x----x---x---oooox---x-----ooooooox----x---x------c---x---------x--------x",
 "x-s------x--x----x----x---x---x---x---ooooooooooooooooooo---x----------x---------x--------x",
 "x--------x--x----x----x---x---x---x-------------------------x----------x---------x--------x",
 "x--------x--x----x----x---x---x---xoooooooooooooooooooooooooo----------x---------x--------x",
 "x--------x--x----x----x---x---x----------------------------------------x---------x--------x",
 "x----oooox--x---------x---x---xooooooooooooooooooooox----------------------------x--------x",
 "x----x------x---oooooox---x-------------------------x----------------------------x--------x",
 "x----x------x---x---------x---------s---------------ooooooooooooo-----ooooooox---x--------x",
 "x----x------x---x---------x-------------------------------------x------------x---x--------x",
 "x--------ooox---x-s-------xooooooooooooxoooooooooooooooooo------xooooo-------x---x--------x",
 "x--------x--x---x----------------------x-------------------------------------x---x--------x",
 "x--------x--x---xoooooooooooooooo------oooooooooooooooooooooxoooooooo--------x------------x",
 "x--------x--x-----------------------------------------------x----------------x------------x",
 "x--------x--x-----s-----------------------------------------x----s-----------xooox--------x",
 "x--------x--xooooooooooooooooooooooooooooooooooooooooooo----oooooooooooooooooox--x--------x",
 "x--------x----------------x------------------------------------------------------x--------x",
 "x--------xooooooooooo-----xooooooooooooooooooooooooooooooooooooooooooooooooooooooo--------x",
 "x----------------------------------------------------r--------------------x---------------x",
 "x----------------------c--------------------------------------------------x---------------x",
 "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx---------xxxxxxxxxxxxxxxxx",
];

/* Challenge 2
   Add appropriate classes to use as objects in your map.  Choose characters to represent these objects and position them on the map.   In Challenge 5 and 6, you will generate the map using the character representation of the objects you chose to place in the world. Get Creative!
*/

let scene,cat;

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
      else if(cols[c] == "s"){
        new scarecrow(c,1,r);
      }else if(cols[c]=="o"){
        new wall(c,1,r)
      }else if(cols[c]=="r"){
        new Rdoor(c,1,r)
      }else if(cols[c]=="c"){
        new cats(c,1,r)
      }else if(cols[c]=="r"){
        new Wdoor(c,1,r)
      }

  }
  }
})

window.addEventListener("DOMContentLoaded", function(){
cat= document.getElementById("cat");
cat.r=0.1;
cat.dr=1;
cat.addEventListener("mouseenter",function(){
cat.rotate=true;})
cat.addEventListener("mouseleave",function(){
cat.rotate=false;
  })
loop();
})


function loop(){
    if(cat.rotate){
    cat.r += cat.dr;
    cat.setAttribute("rotation",{x:0, y:0, z: cat.r});
     window.requestAnimationFrame( loop );
  }




}


