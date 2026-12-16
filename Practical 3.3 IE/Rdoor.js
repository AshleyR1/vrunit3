class Rdoor{

  constructor(x,y,z){
    this.x = x;
    this.y = y;
    this.z = y;

    this.obj = document.createElement("a-sphere");
    this.obj.setAttribute("radius",0.5);
    this.obj.setAttribute("color","red");
    this.obj.setAttribute("position",{x:x,y:y,z:z});
    scene.append(this.obj);

  }



}