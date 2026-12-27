import {useRef} from 'react';
import {StoryLinkLabel} from '../basic/StoryLinkLabel';
import {storyPath,type Story} from '../../content/stories';
export function StoryMosaicTile({story,touchMode,revealed,onToggle}:{story:Story;touchMode:boolean;revealed:boolean;onToggle:()=>void}){
 const displayName=story.fullName??story.name,destination=storyPath(story.slug),days=new Intl.NumberFormat('en-SG').format(story.daysFree);
 const titleId=`tile-title-${story.slug}`,descriptionId=`tile-description-${story.slug}`,milestoneId=`tile-milestone-${story.slug}`,copyId=`tile-copy-${story.slug}`;
 const gesture=useRef<{id:number;x:number;y:number;moved:boolean}|null>(null),lastPointer=useRef('mouse');
 return <article className="v2-linked-card" data-touch={touchMode} data-revealed={touchMode&&revealed}
 onPointerDown={e=>{lastPointer.current=e.pointerType;if((e.pointerType==='touch'||e.pointerType==='pen'||(touchMode&&e.pointerType==='mouse'&&matchMedia('(max-width:600px)').matches))&&!(e.target as HTMLElement).closest('.v2-tile-cta')){gesture.current={id:e.pointerId,x:e.clientX,y:e.clientY,moved:false};e.currentTarget.setPointerCapture(e.pointerId)}}}
 onPointerMove={e=>{const g=gesture.current;if(g&&Math.hypot(e.clientX-g.x,e.clientY-g.y)>10)g.moved=true}}
 onPointerCancel={()=>{gesture.current=null}}
 onPointerUp={e=>{const g=gesture.current;gesture.current=null;if(g&&g.id===e.pointerId&&!g.moved&&Math.hypot(e.clientX-g.x,e.clientY-g.y)<=10)onToggle()}}>
 <img src={story.photo.file} alt={story.photo.alt} loading="lazy"/>
 <div className="v2-tile-milestone" id={milestoneId} aria-hidden="true"><span className="v2-tile-i-am">I AM</span><strong>{days}</strong><span className="v2-tile-days-label"><span className="v2-tile-days-mobile">DAYS DRUG-FREE</span><span className="v2-tile-days-desktop">DAYS DRUG-FREE</span></span></div>
 <button className="v2-tile-toggle" hidden={!touchMode} aria-expanded={revealed} aria-controls={copyId} aria-label={`${revealed?'Hide':'Reveal'} story: ${displayName}, ${days} days drug-free`} onClick={e=>{if(e.detail===0)onToggle()}}/>
 <div className="v2-card-copy" id={copyId} aria-hidden={touchMode&&!revealed?true:undefined}><h3 id={titleId}>{displayName}</h3><p id={descriptionId}>{story.listingDescription??story.description}</p>{touchMode&&<a className="v2-tile-cta" href={destination} tabIndex={revealed?0:-1}><StoryLinkLabel>Read story</StoryLinkLabel></a>}{!touchMode&&<span className="v2-tile-cta v2-desktop-cta" aria-hidden="true" aria-disabled={!destination||undefined}><StoryLinkLabel>Read story</StoryLinkLabel></span>}</div>
 <a className="v2-card-link v2-tile-link" hidden={touchMode} href={destination} aria-labelledby={titleId} aria-describedby={`${descriptionId} ${milestoneId}`} onClick={e=>{if(e.detail!==0&&(lastPointer.current==='touch'||lastPointer.current==='pen'))e.preventDefault()}}><span className="sr-only">Read story</span></a>
 </article>;
}
