const preloader=document.getElementById('preloader');
window.addEventListener('load',()=>{setTimeout(()=>preloader.classList.add('hide'),350)});
const menu=document.querySelector('.menu-btn'),links=document.querySelector('.nav-links');
menu.addEventListener('click',()=>links.classList.toggle('open'));
document.querySelectorAll('.nav-links a').forEach(a=>a.addEventListener('click',()=>links.classList.remove('open')));
const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting)e.target.classList.add('show')}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
const top=document.getElementById('top');
window.addEventListener('scroll',()=>top.style.display=scrollY>600?'block':'none');
top.onclick=()=>scrollTo({top:0,behavior:'smooth'});
function handleSubmit(e){e.preventDefault();document.getElementById('form-message').textContent='Thanks! Your message form is ready for backend/email integration.';e.target.reset();return false}
