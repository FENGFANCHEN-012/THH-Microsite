import {useEffect,type RefObject} from 'react';
// From the Figma Make prototype (Story Listing — Basic Template (Latest), Dec 2026), unchanged.
// Scroll progress for the individual story heroes: the "I AM / number / DAYS DRUG-FREE" block
// fades up and out, then the name + description fade in, while the photo stays pinned.
export function useOriginalStoryReveal(root:RefObject<HTMLElement|null>,motion:boolean){
 useEffect(()=>{const el=root.current;if(!el)return;let frame=0;
  const clamp=(v:number)=>Math.max(0,Math.min(1,v)),ease=(v:number)=>v*v*(3-2*v);
  const draw=()=>{frame=0;const top=scrollY+el.getBoundingClientRect().top,start=Math.max(0,top-innerHeight*.35),distance=innerWidth<=900?Math.min(340,innerHeight*.4):Math.min(520,innerHeight*.52),hold=Math.min(180,innerHeight*.2),release=start+distance+hold,p=motion?clamp((scrollY-start)/distance):1;
   const exit=ease(clamp((p-.53)/.217)),reveal=ease(clamp((p-.747)/.145));
   el.style.setProperty('--lee-runway',motion?`${Math.max(0,release-top)}px`:'0px');
   el.style.setProperty('--simple-milestone-opacity',String(motion?1-exit:0));el.style.setProperty('--simple-milestone-y',`${motion?-exit*12:0}px`);
   el.style.setProperty('--simple-reveal',String(motion?reveal:1));el.style.setProperty('--simple-entrance',`${motion?(1-reveal)*16:0}px`);
   el.dataset.progress=p.toFixed(3);el.dataset.release=release.toFixed(2);
  };const request=()=>{if(!frame)frame=requestAnimationFrame(draw)};draw();const observer=new ResizeObserver(request);observer.observe(el.querySelector('.lee-hero-frame')!);window.addEventListener('scroll',request,{passive:true});window.addEventListener('resize',request);return()=>{cancelAnimationFrame(frame);observer.disconnect();window.removeEventListener('scroll',request);window.removeEventListener('resize',request)};
 },[root,motion]);
}
