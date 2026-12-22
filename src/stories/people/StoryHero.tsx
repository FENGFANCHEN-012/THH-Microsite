import {useRef} from 'react';
import {useOriginalStoryReveal} from '../basic/useOriginalStoryReveal';
import {useMotion} from '../basic/motion';
import type {Image} from '../types';
// Individual story hero (Figma Make: LeeHero / ClementHero / BobbyHero / JasonHero).
// The prototype has four identical copies; the handoff asks for one shared component,
// so the four pages pass their own photo, number, name and description.
export function StoryHero({photo,daysFree,name,description}:{photo:Image;daysFree:number;name:string;description:string}){
 const root=useRef<HTMLElement>(null),motion=useMotion();
 useOriginalStoryReveal(root,motion);
 // Fixed numbers from the Content Matrix (decision 2026-12-22), not a live counter.
 const days=daysFree.toLocaleString('en-SG');
 return <header ref={root} className="lee-hero" data-simplified="true" data-motion={motion?'on':'off'} aria-label={`${name}: ${days} days drug free`}><div className="lee-hero-frame"><img className="lee-hero-image" {...photo}/><div className="lee-hero-overlay"/><div className="lee-milestone" aria-hidden="true"><span className="lee-i-am">I AM</span><strong>{days}</strong><span className="lee-days">DAYS DRUG-FREE</span></div><div className="lee-identity"><h1>{name}</h1><p>{description}</p></div></div></header>;
}
