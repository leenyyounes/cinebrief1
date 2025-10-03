// Simple particles background
const particlesContainer = document.getElementById("particles");
if(particlesContainer){
  for(let i=0; i<50; i++){
    const p = document.createElement("div");
    p.className = "particle";
    p.style.left = Math.random()*100 + "vw";
    p.style.top = Math.random()*100 + "vh";
    p.style.width = (2+Math.random()*3) + "px";
    p.style.height = p.style.width;
    p.style.animationDuration = (5+Math.random()*10) + "s";
    particlesContainer.appendChild(p);
  }
}
