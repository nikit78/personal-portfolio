'use strict';
const menu = document.querySelector('.menu');
const nav = document.querySelector('#nav');
function closeMenu(){menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Open navigation');nav.classList.remove('open')}
menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')==='true';if(open)closeMenu();else{menu.setAttribute('aria-expanded','true');menu.setAttribute('aria-label','Close navigation');nav.classList.add('open')}});
nav.querySelectorAll('a').forEach(link=>link.addEventListener('click',closeMenu));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){closeMenu();menu.focus()}});
window.addEventListener('resize',()=>{if(window.innerWidth>620)closeMenu()});
document.querySelector('#year').textContent=new Date().getFullYear();
const links=[...nav.querySelectorAll('a')];
if('IntersectionObserver' in window){const observer=new IntersectionObserver(entries=>{for(const entry of entries){if(entry.isIntersecting){links.forEach(link=>link.classList.toggle('active',link.hash==='#'+entry.target.id))}}},{rootMargin:'-20% 0px -55% 0px'});links.forEach(link=>{const el=document.querySelector(link.hash);if(el)observer.observe(el)})}
