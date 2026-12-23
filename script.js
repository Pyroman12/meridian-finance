
const menuButton=document.querySelector('.menu-toggle');
const nav=document.querySelector('.main-nav');
if(menuButton&&nav){menuButton.addEventListener('click',()=>{nav.classList.toggle('open');menuButton.setAttribute('aria-expanded',nav.classList.contains('open')?'true':'false');menuButton.textContent=nav.classList.contains('open')?'×':'☰';});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menuButton.textContent='☰';}));}
const fmt=n=>new Intl.NumberFormat('fr-FR',{maximumFractionDigits:2}).format(n)+' €';
const amount=document.getElementById('amount'),amountOut=document.getElementById('amountOut'),months=document.getElementById('months'),rate=document.getElementById('rate'),payment=document.getElementById('payment'),total=document.getElementById('total');
function calc(){if(!amount||!months||!rate)return;const p=Number(amount.value),m=Number(months.value),r=Number(rate.value)/100/12;const v=r===0?p/m:p*r/(1-Math.pow(1+r,-m));if(amountOut)amountOut.textContent=fmt(p);if(payment)payment.textContent=fmt(v);if(total)total.textContent=fmt(v*m);}
[amount,months,rate].forEach(el=>el&&el.addEventListener('input',calc));calc();
document.querySelectorAll('.faq-question').forEach(btn=>btn.addEventListener('click',()=>{const item=btn.closest('.faq-item');item.classList.toggle('open');btn.setAttribute('aria-expanded',item.classList.contains('open')?'true':'false');}));
const demoForm=document.getElementById('demoContact');if(demoForm)demoForm.addEventListener('submit',e=>{e.preventDefault();const msg=document.getElementById('formMessage');msg.textContent='Message de démonstration validé. Aucun message n’a été envoyé et aucune donnée n’a été enregistrée.';demoForm.reset();});
const chat=document.querySelector('.chat-placeholder'),hint=document.querySelector('.chat-hint');if(chat&&hint)chat.addEventListener('click',()=>hint.classList.toggle('show'));
