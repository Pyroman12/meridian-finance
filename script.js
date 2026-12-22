const amount = document.getElementById('amount');
const amountLabel = document.getElementById('amountLabel');
const duration = document.getElementById('duration');
const monthlyValue = document.getElementById('monthlyValue');
const fmt = n => new Intl.NumberFormat('fr-FR',{maximumFractionDigits:0}).format(n) + ' €';
function calculate(){const principal=Number(amount.value);const months=Number(duration.value);const illustrativeRate=.045/12;const payment=principal*illustrativeRate/(1-Math.pow(1+illustrativeRate,-months));amountLabel.textContent=fmt(principal);monthlyValue.textContent=fmt(payment);}
amount.addEventListener('input',calculate);duration.addEventListener('change',calculate);calculate();
const menuToggle=document.getElementById('menuToggle'),nav=document.getElementById('mainNav');
menuToggle.addEventListener('click',()=>{nav.classList.toggle('open');menuToggle.textContent=nav.classList.contains('open')?'×':'☰';});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menuToggle.textContent='☰';}));
document.getElementById('dismissDemo').addEventListener('click',()=>document.querySelector('.demo-strip').remove());
const form=document.getElementById('demoForm');
form.addEventListener('submit',e=>{e.preventDefault();const msg=document.getElementById('formMessage');msg.textContent='Simulation réussie : votre formulaire de démonstration a été validé. Aucune donnée n’a été envoyée ni enregistrée.';form.reset();});
