class cat{
//   <a-entity position="0 0 0">
//     <!-- Main body -->
//     <a-sphere position="0 1.1 0"  scale="0.65 0.8 0.38" color="#17151a"> </a-sphere>
//     <!-- Chest -->
//     <a-sphere position="0 1.35 0.28" scale="0.42 0.55 0.3" color="#211e25"></a-sphere>

//     <!-- Head -->
//     <a-sphere position="0 2.05 0.25" scale="0.48 0.45 0.4" color="#17151a"> </a-sphere>

//     <!-- Ears -->
//     <a-cone position="-0.32 2.53 0.2" radius-bottom="0.18" radius-top="0.01" height="0.55" color="#17151a">
//     </a-cone>

//     <a-cone position="0.32 2.53 0.2" radius-bottom="0.18" radius-top="0.01" height="0.55" color="#17151a">
//     </a-cone>

//     <!-- Eyes -->
//     <a-sphere position="-0.19 2.12 0.61" scale="0.105 0.13 0.045" color="#f5d94c">
//     </a-sphere>

//     <a-sphere position="0.19 2.12 0.61" scale="0.105 0.13 0.045" color="#f5d94c">
//     </a-sphere>

//     <!-- Pupils -->
//     <a-sphere position="-0.19 2.12 0.65" scale="0.035 0.105 0.02" color="#090909"> </a-sphere>

//     <a-sphere position="0.19 2.12 0.65" scale="0.035 0.105 0.02" color="#090909"></a-sphere>

//     <!-- Nose -->
//     <a-sphere position="0 1.96 0.65" scale="0.07 0.045 0.04" color="#d18c91"> </a-sphere>

//     <!-- Front legs -->
//     <a-cylinder position="-0.3 0.55 0.2" radius="0.12" height="0.9" color="#17151a"></a-cylinder>

//     <a-cylinder position="0.3 0.55 0.2"
//       radius="0.12" height="0.9"
//       color="#17151a">
//     </a-cylinder>

//     <!-- Paws -->
//     <a-sphere position="-0.3 0.12 0.23"
//       scale="0.18 0.12 0.22"
//       color="#17151a">
//     </a-sphere>

//     <a-sphere position="0.3 0.12 0.23"
//       scale="0.18 0.12 0.22"
//       color="#17151a">
//     </a-sphere>

//     <!-- Back legs -->
//     <a-sphere position="-0.42 0.48 -0.18"
//       scale="0.2 0.4 0.3"
//       color="#17151a">
//     </a-sphere>

//     <a-sphere position="0.42 0.48 -0.18"
//       scale="0.2 0.4 0.3"
//       color="#17151a">
//     </a-sphere>

//     <!-- Curved tail -->
//     <a-sphere position="0.6 1.35 -0.2"
//       scale="0.16 0.18 0.16"
//       color="#17151a">
//     </a-sphere>

//     <a-sphere position="0.85 1.65 -0.2"
//       scale="0.15 0.22 0.15"
//       color="#17151a">
//     </a-sphere>

//     <a-sphere position="1.05 1.95 -0.2"
//       scale="0.14 0.22 0.14"
//       color="#17151a">
//     </a-sphere>

//     <a-sphere position="1.12 2.25 -0.2"
//       scale="0.14 0.2 0.14"
//       color="#17151a">
//     </a-sphere>

// <a-entity id="cathat" rotation="0 60 0">
//     <a-cylinder position="0 2.53 0.18" radius="0.85" height="0.07" color="#383845" rotation="0 0 -12"> </a-cylinder>
//     <a-cone position="0 3.05 0.18" radius-bottom="0.48"  radius-top="0.015" height="1.15" color="#383845" rotation="0 0 -12"></a-cone>


// </a-entity>
//   </a-entity>
  constructor(x,y,z){
    this.x = x;
    this.y = y;
    this.z = y;

    this.obj = document.createElement("a-sphere");
    this.obj.setAttribute("radius",0.5);
    this.obj.setAttribute("color","blue");
    this.obj.setAttribute("position",{x:x,y:y,z:z});
    scene.append(this.obj);

  }



}