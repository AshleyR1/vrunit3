class Ufo{
    constructor(x,y,z){
        this.x = x;
        this.y = y;
        this.z = z;
        this.dy = -0.01;

        this.obj=Ufo.cloneNode(true);
        this.obj,addEventListener("click", ()=>{
            this.fall=true;
        })
        this.obj.setAttribute("position",{x:this.x, y:this.y, z:this.z});
        scene.append(this.obj);
    }

    descend(){
    if(this.fall){
        this.y += this.dy;
        this.obj.setAttribute("position",{
            x:this.x,
            y:this.y,
            z:this.z
        });
    }}
}