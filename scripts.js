

function scrollCarousel(distance){
  document.getElementById('carousel').scrollBy({left:distance,behavior:'smooth'});
}

const carousel=document.getElementById('carousel');
const dots=document.querySelectorAll('.dot');

carousel.addEventListener('scroll',()=>{
  const index=Math.round(carousel.scrollLeft/260);
  dots.forEach((dot,i)=>dot.classList.toggle('active',i===index));
});
