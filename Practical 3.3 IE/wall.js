class wall{
 constructor(x,y,z){
    this.x = x;
    this.y = y;
    this.z = y;


    this.obj = document.createElement("a-box");
    this.obj.setAttribute("color","white");
    this.obj.setAttribute("height",5);
  
    this.obj.setAttribute("position",{x:x,y:y,z:z});
    scene.append(this.obj);


  }



}