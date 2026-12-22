import {useRef,type CSSProperties} from 'react';
import {useOriginalStoryReveal} from '../basic/useOriginalStoryReveal';
import {useMotion} from '../basic/motion';
import type {Image} from '../types';
// Full-screen opening of every story page: photo and day count, then name and one line.
export function StoryHero({photo,focus='50% 25%',phoneFocus='50% 50%',daysFree,name,description}:{photo:Image;focus?:string;phoneFocus?:string;daysFree:number;name:string;description:string}){
 const root=useRef<HTMLElement>(null),motion=useMotion();
 useOriginalStoryReveal(root,motion);
 // Fixed numbers from the Content Matrix (decision 2026-12-22), not a live counter.
 const days=daysFree.toLocaleString('en-SG');
 return <header ref={root} className="lee-hero" data-simplified="true" data-motion={motion?'on':'off'} aria-label={`${name}: ${days} days drug free`}><div className="lee-hero-frame"><img className="lee-hero-image" style={{'--hero-focus':focus,'--hero-focus-phone':phoneFocus} as CSSProperties} {...photo}/><div className="lee-hero-overlay"/><div className="lee-milestone" aria-hidden="true"><span className="lee-i-am">I AM</span><strong>{days}</strong><span className="lee-days">DAYS DRUG-FREE</span></div><div className="lee-identity"><h1 style={{'--name-word':Math.max(...name.split(/\s+/).map(word=>word.length))} as CSSProperties}>{name}</h1><p>{description}</p></div></div></header>;
}
