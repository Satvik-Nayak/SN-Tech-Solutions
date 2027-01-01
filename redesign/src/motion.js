import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
gsap.registerPlugin(ScrollTrigger);
export function useMotion(){
 if(matchMedia('(prefers-reduced-motion: reduce)').matches)return ()=>{};
 const lenis=new Lenis({duration:1.05,smoothWheel:true,anchors:true});
 lenis.on('scroll',ScrollTrigger.update);
 const tick=t=>lenis.raf(t*1000);gsap.ticker.add(tick);
 const cleanup=[];
 const ctx=gsap.context(()=>{
  gsap.fromTo('.mask-word > span',{yPercent:110},{yPercent:0,duration:.85,stagger:.06,ease:'power3.out',clearProps:'transform'});
  const hero=document.querySelector('.hero');
  if(hero){
   // A discrete 36-frame photographic camera push, synchronized with scroll.
   const p={frame:0};
   gsap.to(p,{frame:35,ease:'none',snap:{frame:1},onUpdate:()=>hero.style.setProperty('--sequence',p.frame/35),scrollTrigger:{trigger:hero,start:'top top',end:'bottom top',scrub:true}});
  }
  document.querySelectorAll('.reveal').forEach(el=>gsap.fromTo(el,{y:24,opacity:0},{y:0,opacity:1,duration:.7,ease:'power2.out',scrollTrigger:{trigger:el,start:'top 94%',once:true}}));
 });
 if(matchMedia('(pointer:fine)').matches)for(const el of document.querySelectorAll('.magnetic')){
  const move=e=>{const b=el.getBoundingClientRect();gsap.to(el,{x:(e.clientX-b.left-b.width/2)*.14,y:(e.clientY-b.top-b.height/2)*.16,duration:.32,overwrite:'auto'})};
  const leave=()=>gsap.to(el,{x:0,y:0,duration:.45,ease:'power3.out'});
  el.addEventListener('pointermove',move);el.addEventListener('pointerleave',leave);cleanup.push(()=>{el.removeEventListener('pointermove',move);el.removeEventListener('pointerleave',leave)});
 }
 return ()=>{cleanup.forEach(f=>f());ctx.revert();gsap.ticker.remove(tick);lenis.destroy()};
}
