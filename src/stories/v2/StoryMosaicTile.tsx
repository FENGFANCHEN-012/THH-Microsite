import {useRef} from 'react';
import type {CategorizedStory} from './collection';
import {storyDescription} from './listingEditorial';
import {listingDaysFree} from './listingMosaic';
import {storyHref} from '../routes';
// Approved fallback presentation assignments; story data and order remain unchanged.
const listingFallbackThemes:Readonly<Record<string,'dark'|'light'>>={"planned-4":"dark","planned-7":"dark","planned-10":"light","planned-15":"light","planned-21":"dark","planned-24":"light","planned-30":"light","planned-36":"dark","planned-38":"dark"};
export function StoryMosaicTile({record,touchMode,revealed,onToggle,descriptionOverride,titleOverride}:{record:CategorizedStory;descriptionOverride?:string;titleOverride?:string;touchMode:boolean;revealed:boolean;onToggle:()=>void}){
 const displayName=titleOverride??record.displayName;
 const fallbackTheme=record.id==='journey'?undefined:listingFallbackThemes[record.id];
 const days=record.daysFree??listingDaysFree[record.id],titleId=`tile-title-${record.id}`,descriptionId=`tile-description-${record.id}`,milestoneId=`tile-milestone-${record.id}`,copyId=`tile-copy-${record.id}`;
 const destination=storyHref(record.storyPage);
 const gesture=useRef<{id:number;x:number;y:number;moved:boolean}|null>(null),lastPointer=useRef('mouse');
 return <article className={destination?'v2-linked-card':undefined} data-fallback-theme={fallbackTheme} data-touch={touchMode} data-revealed={touchMode&&revealed}
 onPointerDown={e=>{lastPointer.current=e.pointerType;if((e.pointerType==='touch'||e.pointerType==='pen'||(touchMode&&e.pointerType==='mouse'&&matchMedia('(max-width:600px)').matches))&&!(e.target as HTMLElement).closest('.v2-tile-cta')){gesture.current={id:e.pointerId,x:e.clientX,y:e.clientY,moved:false};e.currentTarget.setPointerCapture(e.pointerId)}}}
 onPointerMove={e=>{const g=gesture.current;if(g&&Math.hypot(e.clientX-g.x,e.clientY-g.y)>10)g.moved=true}}
 onPointerCancel={()=>{gesture.current=null}}
 onPointerUp={e=>{const g=gesture.current;gesture.current=null;if(g&&g.id===e.pointerId&&!g.moved&&Math.hypot(e.clientX-g.x,e.clientY-g.y)<=10)onToggle()}}>
 {!fallbackTheme&&<img src={record.thumbnail.src} width={record.thumbnail.width} height={record.thumbnail.height} alt={record.thumbnail.alt} loading="lazy"/>}
 <div className="v2-tile-milestone" id={milestoneId} aria-hidden="true">{days!==undefined?<><span className="v2-tile-i-am">I AM</span><strong>{new Intl.NumberFormat('en-SG').format(days)}</strong><span className="v2-tile-days-label"><span className="v2-tile-days-mobile">DAYS DRUG-FREE</span><span className="v2-tile-days-desktop">DAYS DRUG-FREE</span></span></>:<strong className="v2-tile-fallback">One life.<br/>One story.</strong>}</div>
 <button className="v2-tile-toggle" hidden={!touchMode} aria-expanded={revealed} aria-controls={copyId} aria-label={`${revealed?'Hide':'Reveal'} story: ${displayName}${days!==undefined?`, ${new Intl.NumberFormat('en-SG').format(days)} days drug-free`:''}`} onClick={e=>{if(e.detail===0)onToggle()}}/>
 <div className="v2-card-copy" id={copyId} aria-hidden={touchMode&&!revealed?true:undefined}><h3 id={titleId}>{displayName}</h3><p id={descriptionId}>{descriptionOverride??storyDescription(record)}</p>{touchMode&&(destination?<a className="v2-tile-cta" href={destination} tabIndex={revealed?0:-1}>Read story ↗</a>:<span className="v2-tile-cta" aria-disabled="true">Read story ↗<span className="sr-only"> — story not yet available</span></span>)}{!touchMode&&<span className="v2-tile-cta v2-desktop-cta" aria-hidden="true" aria-disabled={!destination||undefined}>Read story ↗</span>}</div>
 {destination&&<a className="v2-card-link v2-tile-link" hidden={touchMode} href={destination} aria-labelledby={titleId} aria-describedby={`${descriptionId}${days!==undefined?' '+milestoneId:''}`} onClick={e=>{if(e.detail!==0&&(lastPointer.current==='touch'||lastPointer.current==='pen'))e.preventDefault()}}><span className="sr-only">Read story</span></a>}
 </article>;
}
