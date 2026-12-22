import {StoryMosaicTile} from './StoryMosaicTile';
import {mobileLaunchStories,type MobileLaunchStory} from './mobileLaunchStories';
import {IntroDaysFree} from './IntroDaysFree';
import {useListingIntro} from './useListingIntro';
import {storyMosaic,progressiveDesktopStoryMosaic} from './listingMosaic';
import {storyDescription} from './listingEditorial';
import {useLayoutEffect,useRef,useState} from 'react';
import {filterStories,categories,type Category} from './collection';
import {CLEMENT_PATH,BOBBY_PATH} from '../routes';
const initialStoryLimit=()=>typeof window!=='undefined'&&window.matchMedia('(min-width:1024px)').matches?12:6;
// Listing-only destinations: recommendation connections remain independently approved.
const listingDestinations:Readonly<Record<string,string>>={
 'mobile-launch-clement':CLEMENT_PATH,
 'mobile-launch-bobby':BOBBY_PATH
};
// history.back() into a freshly loaded listing keeps the browser's own scroll position; every later
// in-app visit to #story-listing must land on the section.
let firstMount=true;
const listingStories=mobileLaunchStories.map(story=>listingDestinations[story.id]?{...story,storyPage:listingDestinations[story.id],internalStoryLink:true}:story);
export function Listing(){

 const [revealed,setRevealed]=useState<string|null>(null),[touchMode,setTouchMode]=useState(()=>matchMedia('(max-width:600px),(hover:none),(pointer:coarse)').matches);
 useLayoutEffect(()=>{
  const phone=matchMedia('(max-width:600px)');let pointerTouch=matchMedia('(hover:none),(pointer:coarse)').matches;
  const input=(e:PointerEvent)=>{if(e.type==='pointermove'&&e.movementX===0&&e.movementY===0)return;if(e.pointerType==='touch'||e.pointerType==='pen')pointerTouch=true;else if(e.pointerType==='mouse')pointerTouch=false;else return;setTouchMode(phone.matches||pointerTouch);if(!phone.matches&&!pointerTouch)setRevealed(null)};
  const reset=()=>setRevealed(null),adapt=()=>{setTouchMode(phone.matches||pointerTouch);reset()},restore=(e:PageTransitionEvent)=>{if(e.persisted)reset()};
  phone.addEventListener('change',adapt);window.addEventListener('pointerdown',input,true);window.addEventListener('pointermove',input,true);window.addEventListener('pageshow',restore);
  return()=>{phone.removeEventListener('change',adapt);window.removeEventListener('pointerdown',input,true);window.removeEventListener('pointermove',input,true);window.removeEventListener('pageshow',restore)};
 },[]);
 const [category,setCategory]=useState<Category|'All Stories'>('All Stories'),[limit,setLimit]=useState(initialStoryLimit),nextCard=useRef<HTMLLIElement|null>(null),hasExpanded=useRef(false);const filtered:MobileLaunchStory[]=filterStories(category,listingStories);
 useLayoutEffect(()=>{if(revealed&&!filtered.slice(0,limit).some(story=>story.id===revealed))setRevealed(null)},[limit,category,revealed]);
 useLayoutEffect(()=>{
  const media=matchMedia('(min-width:1024px)'),mobile=matchMedia('(max-width:600px)');
  // Discard an untouched desktop default on mobile, but retain intentional Show More expansion.
  const adapt=()=>setLimit(current=>mobile.matches&&!hasExpanded.current?6:Math.max(current,media.matches?12:6));
  adapt();media.addEventListener('change',adapt);mobile.addEventListener('change',adapt);return()=>{media.removeEventListener('change',adapt);mobile.removeEventListener('change',adapt)};
 },[]);
 const introRef=useRef<HTMLDivElement|null>(null);useListingIntro(introRef);
 useLayoutEffect(()=>{
  const stage=introRef.current;if(!stage)return;
  const intro=stage.querySelector<HTMLElement>('.v2-list-intro')!,copy=intro.querySelector<HTMLElement>('div:not(.v2-intro-numbers)>p')!,cue=intro.querySelector<HTMLElement>('.v2-discover')!;
  const measure=()=>{
   stage.style.setProperty('--intro-cta-offset','0px');stage.style.setProperty('--intro-mobile-shift','0px');
   // Offset dimensions ignore scroll transforms, so scroll choreography stays independent.
   if(matchMedia('(min-width:1024px)').matches){
    stage.style.setProperty('--intro-review-height',`${intro.offsetHeight}px`);
    const clearance=intro.offsetHeight-cue.offsetTop-cue.offsetHeight;
    stage.style.setProperty('--intro-cta-offset',`${clearance-32}px`);
    const heading=intro.querySelector<HTMLElement>('h1')!;
    const groups=[...intro.querySelectorAll<HTMLElement>('.v2-intro-numbers-desktop>.v2-intro-number')];
    const byIndex=Object.fromEntries(groups.map(group=>[Number(group.className.match(/v2-intro-number-(\d+)/)![1])-1,group])) as Record<number,HTMLElement>;
    const titleTop=heading.offsetTop,line=Number.parseFloat(getComputedStyle(heading).lineHeight);
    const copyTop=copy.offsetTop,copyBottom=copyTop+copy.offsetHeight;
    // Measured 1440×900 reference: title top 134, copy bottom 592, cue top 760.
    const lowerExtra=Math.max(-84,Math.min(84,(cue.offsetTop-copyBottom-168)*.5));
    const y:Record<number,number>={0:Math.max(8,titleTop-92.359375),1:Math.max(8,titleTop-96.984375),2:Math.max(8,titleTop-50.71875),4:copyBottom+8+lowerExtra,5:copyTop-94*(line/208),6:copyBottom+9.578125+lowerExtra};
    const intersectsX=(a:HTMLElement,b:HTMLElement)=>a.offsetLeft<b.offsetLeft+b.offsetWidth&&b.offsetLeft<a.offsetLeft+a.offsetWidth;
    // Move the lower pair together; retain the reference's 1.578px stagger.
    let lowerLimit=intro.offsetHeight-8-byIndex[6].offsetHeight;
    const cueLeft=cue.offsetLeft-cue.offsetWidth/2;
    for(const index of [4,6])if(byIndex[index].offsetLeft<cueLeft+cue.offsetWidth&&cueLeft<byIndex[index].offsetLeft+byIndex[index].offsetWidth){
     lowerLimit=Math.min(lowerLimit,cue.offsetTop-8-byIndex[index].offsetHeight+(index===4?1.578125:0));
    }
    let lowerRight=Math.min(y[6],lowerLimit);
    if(intersectsX(byIndex[5],byIndex[6])){
     y[5]=Math.min(y[5],lowerLimit-byIndex[5].offsetHeight-6);
     lowerRight=Math.min(lowerLimit,Math.max(lowerRight,y[5]+byIndex[5].offsetHeight+6));
    }
    y[6]=lowerRight;y[4]=lowerRight-1.578125;
    groups.forEach(group=>{const index=Number(group.className.match(/v2-intro-number-(\d+)/)![1])-1;group.style.setProperty('--desktop-zone-y',y[index]+'px')});
   }else if(matchMedia('(max-width:600px)').matches){
    const heading=intro.querySelector<HTMLElement>('h1')!;
    const background=intro.querySelector<HTMLElement>('.v2-intro-numbers-mobile')!;
    const titleTop=heading.offsetTop+40;
    const firstLine=Number.parseFloat(getComputedStyle(heading).lineHeight);
    const descriptionTop=copy.offsetTop+40,descriptionBottom=descriptionTop+copy.offsetHeight;
    const lowerOffset=Math.max(0,(intro.offsetHeight-(descriptionBottom-40)-240)*.5);
    const groups=[...background.querySelectorAll<HTMLElement>('.v2-intro-number')];
    const positions:Record<string,number>={
     'Top Left':Math.max(50,titleTop-166),
     'Top Right':Math.max(79.85,titleTop-136.15),
     'Middle Left':titleTop+firstLine*.1125,
     'Middle Bottom Right':descriptionTop-34,
     'Bottom Right':descriptionBottom+25+lowerOffset,
     'Bottom Left':descriptionBottom+89+lowerOffset
    };
    // Clamp the lower pair together, preserving their stagger and an 8px cue clearance.
    const lowerGroups=groups.filter(group=>['Number - Bottom Left','Number - Bottom Right'].includes(group.dataset.numberName!));
    const lowerBottom=Math.max(...lowerGroups.map(group=>positions[group.dataset.numberName!.replace('Number - ','')]+group.offsetHeight));
    const lift=Math.min(0,cue.offsetTop+40-8-lowerBottom);
    for(const group of groups){
     const name=group.dataset.numberName!.replace('Number - ','');
     group.style.setProperty('--mobile-zone-y',`${positions[name]+(name==='Bottom Left'||name==='Bottom Right'?lift:0)}px`);
    }
    stage.style.setProperty('--mobile-zone-intro-height',`${intro.getBoundingClientRect().height}px`);
   }
  };
  const observer=new ResizeObserver(measure);observer.observe(intro);window.addEventListener('resize',measure);measure();
  return()=>{observer.disconnect();window.removeEventListener('resize',measure)};
 },[]);
 const gridRef=useRef<HTMLUListElement|null>(null),[desktopWidth,setDesktopWidth]=useState(1279);
 useLayoutEffect(()=>{
  const grid=gridRef.current;if(!grid)return;
  const media=matchMedia('(min-width:1024px)');
  const measure=()=>{if(media.matches){const width=grid.getBoundingClientRect().width;setDesktopWidth(current=>Math.abs(current-width)>.01?width:current)}};
  measure();const observer=new ResizeObserver(measure);observer.observe(grid);media.addEventListener('change',measure);
  return()=>{observer.disconnect();media.removeEventListener('change',measure)};
 },[filtered.length]);
 const mosaic=storyMosaic(filtered.length),desktopMosaic=progressiveDesktopStoryMosaic(filtered.length,limit,desktopWidth);
 const desktopHeight=Math.max(0,...desktopMosaic.slice(0,limit).map(tile=>tile.top+tile.height));
 const rows:{start:number;items:typeof filtered}[]=[];for(let start=0,row=0;start<filtered.length;row++){const remaining=filtered.length-start;const preferred=[2,3][row%2];const size=remaining<=3?remaining:remaining-preferred===1?(preferred===3?2:3):preferred;rows.push({start,items:filtered.slice(start,start+size)});start+=size;}
 // Complete the existing mobile intro collapse before resolving a collection fragment.
 useLayoutEffect(()=>{
  const land=()=>{
   if(location.hash!=='#story-listing')return;
   const stage=introRef.current!,intro=stage.querySelector<HTMLElement>('.v2-list-intro')!;
   stage.style.setProperty('--listing-chrome-height',`${stage.getBoundingClientRect().top+scrollY}px`);
   if(matchMedia('(max-width:600px) and (prefers-reduced-motion:no-preference)').matches){
    const top=stage.getBoundingClientRect().top+scrollY,height=intro.offsetHeight,distance=Math.min(480,(height+top)*.6);
    stage.style.setProperty('--listing-scroll-distance',`${distance}px`);
    stage.style.setProperty('--mobile-handoff',`${Math.max(0,height-distance)}px`);
   }
   const review=document.querySelector<HTMLElement>('.home-header');
   const clearance=review&&['sticky','fixed'].includes(getComputedStyle(review).position)?review.getBoundingClientRect().height:0;
   const target=document.getElementById('story-listing')!;
   target.style.scrollMarginTop=`${clearance}px`;
   scrollTo({top:target.getBoundingClientRect().top+scrollY-clearance-20,behavior:'instant'});
  };
  // Let native history restoration handle back/forward entries.
  let frame=0;
  const restored=firstMount&&(performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming)?.type==='back_forward';
  firstMount=false;
  if(!restored){land();frame=requestAnimationFrame(land)}
  window.addEventListener('hashchange',land);return()=>{cancelAnimationFrame(frame);window.removeEventListener('hashchange',land)};
 },[]);
 const showMore=()=>{hasExpanded.current=true;const target=nextCard.current;setLimit(n=>n+6);requestAnimationFrame(()=>(target?.querySelector<HTMLElement>(touchMode?'.v2-tile-toggle':'a[href]')??target)?.focus({preventScroll:true}))};
 return <><div className="v2-list-opening" ref={introRef}><section className="v2-list-intro"><IntroDaysFree/><div><h1>40 Stories.<br/>40 Lives.</h1><p>Forty stories of hope.<br className="v2-intro-mobile-sentence-break"/><span className="v2-intro-desktop-sentence-space"> </span>Forty lives transformed.<br/> One mission of restoration.</p><a className="v2-discover" href="#featured-story"><span>DISCOVER THEIR STORIES</span>{' '}<span className="v2-intro-cue-arrow">↓</span></a></div></section></div><section className="v2-feature v2-feature-editorial" id="featured-story" data-story-pending="true"><div className="v2-feature-link"><span className="v2-feature-image-frame"><img src="/media/home/moses-garden.webp" width={701} height={1069} alt="Moses Arulandu in a greenhouse surrounded by greenery."/></span><div><span className="v2-feature-label">FEATURED STORY</span><h2>Moses Arulandu</h2><p>Making the choice to find peace.</p><span className="v2-feature-cta" aria-hidden="true"><span className="v2-feature-cta-text">Read story</span><span className="v2-feature-arrow" aria-hidden="true"> ↗</span></span></div></div></section><section id="story-listing" className="v2-collection" aria-labelledby="v2-collection-title"><h2 id="v2-collection-title">Explore more stories</h2><div className="v2-filters" aria-label="Filter stories by category">{(['All Stories',...categories] as const).map(c=><button key={c} data-filter-label={c} aria-pressed={c===category} onClick={()=>{hasExpanded.current=false;setRevealed(null);setCategory(c);setLimit(initialStoryLimit())}}>{c}</button>)}</div><div className="v2-launch-mosaic" data-all-stories={category==='All Stories'}>{filtered.length?<ul ref={gridRef} className="v2-story-grid" style={{'--desktop-mosaic-height':`${desktopHeight}px`} as React.CSSProperties}>{rows.map(row=><li className="v2-story-row" data-row-size={row.items.length} key={row.start}><ul>{row.items.map((r,j)=>{const i=row.start+j;return <li key={r.id} ref={i===limit?nextCard:undefined} hidden={i>=limit} className={i>=limit?'v2-mobile-hidden':undefined} style={{flexGrow:(r.thumbnail.width||1)/(r.thumbnail.height||1),flexBasis:0,'--desktop-tile-left':`${desktopMosaic[i].left}px`,'--desktop-tile-top':`${desktopMosaic[i].top}px`,'--desktop-tile-width':`${desktopMosaic[i].width}px`,'--desktop-tile-height':`${desktopMosaic[i].height}px`,'--tile-column':mosaic[i].column,'--tile-row':mosaic[i].row,'--tile-span':mosaic[i].columns,'--tile-rows':mosaic[i].rows,'--tile-tablet-column':mosaic[i].tabletColumn,'--tile-tablet-row':mosaic[i].tabletRow,'--tile-tablet-span':mosaic[i].tabletColumns} as React.CSSProperties} tabIndex={touchMode||r.storyPage?undefined:0} data-record-id={r.id} data-desktop-size={r.id==='journey'?'M':'S'}><StoryMosaicTile record={r} titleOverride={r.id==='mobile-launch-bobby'?'Bobby Cheong Kum Tin':r.displayName} descriptionOverride={r.previewDescription} touchMode={touchMode} revealed={revealed===r.id} onToggle={()=>setRevealed(current=>current===r.id?null:r.id)}/></li>})}</ul></li>)}</ul>:<p className="v2-empty">No stories in this category yet. Choose All Stories to explore the collection.</p>}{limit<filtered.length&&<button className="v2-show-more" onClick={showMore}>Show 6 more stories</button>}{<aside className="v2-coming-soon" data-coming-soon-size="S"><div className="v2-coming-soon-copy"><h3>The story continues.</h3><p>More stories of second chances and new<br className="v2-coming-soon-desktop-break"/> beginnings to come.</p></div></aside>}</div></section></>;
}
