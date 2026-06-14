document.addEventListener("DOMContentLoaded",()=>{

const hero=document.querySelector(".hero");
if(!hero) return;

const canvas=document.createElement("canvas");
canvas.id="balatro-bg";
hero.prepend(canvas);

const ctx=canvas.getContext("2d");

function resize(){
  canvas.width=window.innerWidth;
  canvas.height=window.innerHeight;
}
resize();
window.addEventListener("resize",resize);

let t=0;
let mx=0.5;

hero.addEventListener("mousemove",(e)=>{
  const r=hero.getBoundingClientRect();
  mx=(e.clientX-r.left)/r.width;
});

function render(){

  t+=0.015;

  ctx.clearRect(0,0,canvas.width,canvas.height);

  for(let x=0;x<canvas.width;x+=5){

    for(let y=0;y<canvas.height;y+=5){

      const nx=x/canvas.width-.5;
      const ny=y/canvas.height-.5;

      const d=Math.sqrt(nx*nx+ny*ny);

      const v=
      Math.sin(d*22-t*7)+
      Math.cos(nx*7+t)+
      Math.sin(ny*9-t*1.5);

      const hue=
      210+
      Math.sin(v+mx*3)*70;

      const alpha=
      0.08+
      Math.abs(Math.sin(v))*0.08;

      ctx.fillStyle=
      `hsla(${hue},90%,60%,${alpha})`;

      ctx.fillRect(x,y,5,5);
    }
  }

  requestAnimationFrame(render);
}

render();

});
