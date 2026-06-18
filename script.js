
document.querySelectorAll('.counter').forEach(counter=>{
let target=+counter.dataset.target,c=0,step=Math.ceil(target/100);
let i=setInterval(()=>{c+=step;counter.textContent=c>=target?target:c;if(c>=target)clearInterval(i);},20);
});
document.querySelector('.faq-btn').onclick=()=>{
let x=document.querySelector('.faq-content');
x.style.display=x.style.display==='block'?'none':'block';
};
document.getElementById('form').onsubmit=(e)=>{
e.preventDefault();
alert('Thank you for registering as a volunteer!');
};
ScrollReveal().reveal('.card,.gallery img,.stats div',{distance:'50px',duration:1000,interval:100});
