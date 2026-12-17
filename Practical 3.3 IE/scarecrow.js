class scarecrow{
  constructor(x,y,z){
    this.x = x;
    this.y = y;
    this.z = y;

    this.obj = document.createElement("a-dodecahedron");
    this.obj.setAttribute("radius",0.5);
    this.obj.setAttribute("color","#D2B55B");
    this.obj.setAttribute("position",{x:x,y:y,z:z});
    scene.append(this.obj);

  }


}