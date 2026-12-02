class Ufo{
    constructor(x,y,z){
        this.x = x;
        this.y = y;
        this.z = z;
        this.dy = -0.01;

        this.obj = document.createElement("a-entity");

        let body = document.createElement("a-cylinder");
        body.setAttribute("position", "0 0 0");
        body.setAttribute("radius","2");
        body.setAttribute("height","0.25");
        body.setAttribute("color","#777f89");
        this.obj.append(body);

        let co = document.createElement("a-cone");
        co.setAttribute("position","0 -0.3 0");
        co.setAttribute("radius-bottom","0.7");
        co.setAttribute("radius-top","0.5");
        co.setAttribute("height","0.5");
        co.setAttribute("color","gray");
        this.obj.append(co);

        let glass = document.createElement("a-cone");
        glass.setAttribute("position","0 0.18 0");
        glass.setAttribute("radius-bottom","1.3");
        glass.setAttribute("radius-top","0.25");
        glass.setAttribute("height","0.45");
        glass.setAttribute("color","gray");
        this.obj.append(glass);

        let sph = document.createElement("a-cylinder");
        sph.setAttribute("position", "0 0.48 0");
        sph.setAttribute("radius","0.65");
        sph.setAttribute("height","0.8");
        sph.setAttribute("color","teal");
        sph.setAttribute("opacity","0.65");
        sph.setAttribute("scale","1 0.7 1");
        this.obj.append(sph);

        this.obj.setAttribute("position",{x:x, y:y, z:z});
        scene.append(this.obj);
    }

    descend(){
        this.y += this.dy;
        this.obj.setAttribute("position",{
            x:this.x,
            y:this.y,
            z:this.z
        });
    }
}