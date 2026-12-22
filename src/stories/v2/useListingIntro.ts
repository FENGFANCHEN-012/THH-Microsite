import {useEffect,type RefObject} from 'react';
// Our fixed .home-header takes the place of the prototype's review bar in the sticky maths.
// Isolated, passive scroll enhancement. CSS supplies a readable no-JS fallback.
export function useListingIntro(ref:RefObject<HTMLDivElement|null>){
 useEffect(()=>{const stage=ref.current;if(!stage)return;
 const media=matchMedia('(min-width:1024px) and (min-height:500px) and (prefers-reduced-motion:no-preference)');
 const mobile=matchMedia('(max-width:600px) and (prefers-reduced-motion:no-preference)');
 const active=()=>media.matches||mobile.matches;
 let frame=0,start=0,distance=1,height=1,featureOrigin=0,featureInset=16,cueTextInset=0,cueEnd=1,lastProgress=0,mobileOverflow=0;
 // Near-linear release: 10% acceleration/deceleration ramps, constant middle velocity.
 const releaseAt=(p:number)=>p<.1?p*p/.18:p>.9?1-(1-p)**2/.18:(p-.05)/.9;
 // Retain the early checkpoint path, then release the remaining empty frame
 // with a C1-continuous Hermite curve; settle before normal scrolling resumes.
 const mobileReleaseAt=(p:number)=>{if(p<=.2)return releaseAt(p);if(p>=.7)return 1;
 const t=(p-.2)/.5;return (2*t*t*t-3*t*t+1)/6+(t*t*t-2*t*t+t)*(.5/.9)+(-2*t*t*t+3*t*t)};
 const draw=()=>{frame=0;const p=active()?Math.max(0,Math.min(1,(scrollY-start)/distance)):0;
 if(p===0&&lastProgress>0)cueEnd=1;lastProgress=p;
 const smooth=(value:number)=>{const t=Math.max(0,Math.min(1,value));return t*t*(3-2*t)};
 const mobileScroll=Math.max(0,scrollY-mobileOverflow);
 const cueExit=mobile.matches?smooth(mobileScroll/64):0;
 stage.style.setProperty('--mobile-cue-y',`${-40*cueExit}px`);
 // Retain the assessed early fade and exclude fully faded mobile cue targets.
 stage.style.setProperty('--mobile-cue-visibility',mobile.matches&&cueExit===1?'hidden':'visible');
 stage.style.setProperty('--mobile-cue-pointer',mobile.matches&&cueExit===1?'none':'auto');
 const drift=smooth((p-.2)/.4);stage.style.setProperty('--number-drift',String(drift));stage.style.setProperty('--number-opacity',String(.12*(1-(mobile.matches?smooth((p-.15)/.45):drift))));
 stage.style.setProperty('--intro-opacity',String(1-smooth(mobile.matches?(p-.2)/.45:(p-.35)/.3)));
 stage.style.setProperty('--intro-scale',String(1-.4*p));stage.style.setProperty('--intro-y',`${-.28*height*p}px`);stage.style.setProperty('--intro-description',String(mobile.matches?1-smooth(mobileScroll/(.85*(start-mobileOverflow+distance/3))):Math.max(0,1-p*3)));stage.style.setProperty('--intro-label',String(Math.max(0,1-p*3)));stage.style.setProperty('--intro-cue',String(mobile.matches?(1-cueExit)*Math.max(0,1-p*6):Math.max(0,1-p*6)));
 // Release unused frame space earlier as the original headline fades.
 // Preserve the early path, pinned distance and final frame geometry.
 const handoff=mobile.matches?mobileReleaseAt(p):releaseAt(p);
 stage.style.setProperty('--mobile-handoff',`${mobile.matches?Math.max(0,height-distance)*handoff:0}px`);
 const feature=stage.nextElementSibling as HTMLElement|null;
 const imageTop=featureOrigin-scrollY-Math.max(0,height-distance)*handoff+featureInset+(mobile.matches?-80:16)*(1-p);
 const intro=stage.querySelector<HTMLElement>('.v2-list-intro')!;
 const cueBottom=intro.getBoundingClientRect().top+cueTextInset-40*cueExit;
 const clip=mobile.matches&&cueExit<1?Math.max(0,cueBottom+7-imageTop):0;
 feature?.style.setProperty('--feature-clip-top',`${clip}px`);
 const visibility=Math.pow(smooth((innerHeight-imageTop-clip)/Math.min(520,innerHeight*.65)),.65)*smooth((mobile.matches?mobileScroll:scrollY)/32);
 feature?.style.setProperty('--feature-reveal',String(active()?(mobile.matches?Math.max(visibility,cueEnd<1?smooth((p-.15)/Math.max(.01,cueEnd-.15)):0):smooth((p-.6)/.4)):1));feature?.style.setProperty('--feature-y',`${active()?(mobile.matches?-80:16)*(1-p):0}px`);
 };
 const request=()=>{if(!frame)frame=requestAnimationFrame(draw)};
 const measure=()=>{const top=stage.getBoundingClientRect().top+scrollY;const previewHeight=document.querySelector('.home-header')?.getBoundingClientRect().height??0;stage.style.setProperty('--listing-preview-bar-height',previewHeight+'px');stage.style.setProperty('--listing-chrome-height',`${top}px`);height=innerHeight-top;distance=innerHeight*.65;mobileOverflow=0;
 if(mobile.matches){const intro=stage.querySelector<HTMLElement>('.v2-list-intro')!,link=intro.querySelector('.v2-discover')!;const range=document.createRange();range.selectNodeContents(link);const previousCue=Number.parseFloat(stage.style.getPropertyValue('--mobile-cue-y'))||0;cueTextInset=range.getBoundingClientRect().bottom-intro.getBoundingClientRect().top-previousCue;height=intro.getBoundingClientRect().height;mobileOverflow=Math.max(0,height-(innerHeight-top));stage.style.setProperty('--mobile-intro-overflow',`${mobileOverflow}px`);distance=Math.min(480,(height+top)*.6);stage.style.setProperty('--listing-scroll-distance',`${distance}px`)}
 else stage.style.removeProperty('--listing-scroll-distance');
 const feature=stage.nextElementSibling as HTMLElement|null;if(feature){feature.style.setProperty('--listing-scroll-distance',`${distance}px`);const collapsed=Number.parseFloat(stage.style.getPropertyValue('--mobile-handoff'))||0;featureOrigin=feature.getBoundingClientRect().top+scrollY+collapsed;featureInset=Number.parseFloat(getComputedStyle(feature).paddingTop)||0;feature.style.setProperty('--listing-scroll-distance',`${distance}px`)}
 start=top-previewHeight+mobileOverflow;draw()};
 // Mobile collapse moves the native anchor target during smooth scrolling.
 // Resolve its final document position once, so pointer/keyboard activation lands correctly.
 const cue=stage.querySelector<HTMLAnchorElement>('.v2-discover');
 const discover=(event:MouseEvent)=>{if(!mobile.matches||event.defaultPrevented||event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
 const feature=stage.nextElementSibling as HTMLElement|null;if(!feature)return;
 event.preventDefault();const collapsed=Number.parseFloat(stage.style.getPropertyValue('--mobile-handoff'))||0;
 const origin=feature.getBoundingClientRect().top+scrollY+collapsed;
 const alignment=(Number.parseFloat(getComputedStyle(feature).scrollMarginTop)||0)+(Number.parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop)||0);
 const lift=Math.max(0,height-distance);let low=0,high=Math.max(0,origin-alignment);
 for(let i=0;i<32;i++){const y=(low+high)/2,p=Math.max(0,Math.min(1,(y-start)/distance)),release=mobileReleaseAt(p);
 if(y+lift*release<origin-alignment)low=y;else high=y}
 const target=(low+high)/2;
 // Direct navigation completes the reveal at its landing point; reverse scrolling still fades continuously.
 cueEnd=Math.max(.16,Math.min(1,(target-start)/distance));
 history.pushState(null,'',cue!.hash);scrollTo({top:Math.max(0,target),behavior:'smooth'});
 };
 cue?.addEventListener('click',discover);
 const observer=new ResizeObserver(measure);const header=document.querySelector('.home-header');if(header)observer.observe(header);
 measure();document.fonts.ready.then(()=>{if(stage.isConnected)measure()});addEventListener('scroll',request,{passive:true});addEventListener('resize',measure);addEventListener('pageshow',measure);addEventListener('hashchange',request);media.addEventListener('change',measure);mobile.addEventListener('change',measure);
 return()=>{cue?.removeEventListener('click',discover);cancelAnimationFrame(frame);observer.disconnect();removeEventListener('scroll',request);removeEventListener('resize',measure);removeEventListener('pageshow',measure);removeEventListener('hashchange',request);media.removeEventListener('change',measure);mobile.removeEventListener('change',measure)};
 },[ref]);
}
