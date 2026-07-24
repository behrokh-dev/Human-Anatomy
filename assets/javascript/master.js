const box = document.querySelector('.box')
const skeleton = document.querySelector('.box>.img2')
const ring = document.querySelector('.box>.xray-ring ')


box.addEventListener('mousemove' , (e)=>{

    const mouseX = e.offsetX
    const mouseY = e.offsetY

    skeleton.style.clipPath = `circle(50px at ${mouseX}px ${mouseY}px  )`
    ring.style.left= mouseX +'px'
    ring.style.top= mouseY +'px'
    ring.style.opacity = '1'
})

box.addEventListener('mouseleave' , ()=>{
    skeleton.style.clipPath = `circle(0 at 0 0)`
    ring.style.opacity = '0'
})

///////////////////////


box.addEventListener("touchmove", (e) => {

  const rect = box.getBoundingClientRect();
  const touch = e.touches[0];
  const touchX = touch.clientX - rect.left;
  const touchY = touch.clientY - rect.top;


  skeleton.style.clipPath = `circle(50px at ${touchX}px ${touchY}px)`;
  ring.style.left = touchX + "px";
  ring.style.top = touchY + "px";
  ring.style.opacity = "1";
});