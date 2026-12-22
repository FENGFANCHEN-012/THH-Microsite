import type {CSSProperties} from 'react';
// Stable original indices preserve each surviving group's position and dispersal vector.
const desktopGroups=[
 {index:0,days:7665},
 {index:1,days:2880},
 {index:2,days:5840},
 {index:4,days:600},
 {index:5,days:8760},
 {index:6,days:4380}
];
// Approved component bounds relative to the 375 × 730 Intro frame (not the viewport).
const mobileGroups=[
 {index:0,name:'Top Left',size:'M',days:7665,x:24,y:50},
 {index:1,name:'Middle Left',size:'S',days:600,x:0,y:225},
 {index:2,name:'Bottom Left',size:'S',days:8760,x:20,y:539},
 {index:4,name:'Top Right',size:'S',days:5840,x:270,y:79.85},
 {index:3,name:'Middle Bottom Right',size:'S',days:2880,x:298,y:350},
 {index:6,name:'Bottom Right',size:'M',days:4380,x:225,y:475}
] as const;
function NumberGroup({days,index,mobile}:{days:number;index:number;mobile?:typeof mobileGroups[number]}){
 return <div className={`v2-intro-number v2-intro-number-${index+1}`} data-number-name={mobile?'Number - '+mobile.name:undefined} data-number-size={mobile?.size} data-number-state={mobile?'default':undefined} style={mobile?{'--mobile-number-x':mobile.x,'--mobile-number-y':mobile.y} as CSSProperties:undefined}><span>I AM</span><strong data-desktop-value={mobile?undefined:days.toLocaleString('en-SG')}>{days.toLocaleString('en-SG')}</strong><span>DAYS DRUG-FREE</span></div>;
}
export function IntroDaysFree(){return <><div className="v2-intro-numbers v2-intro-numbers-desktop" aria-hidden="true">{desktopGroups.map(group=><NumberGroup days={group.days} index={group.index} key={group.index}/>)}</div><div className="v2-intro-numbers v2-intro-numbers-mobile" aria-hidden="true">{mobileGroups.map(group=><NumberGroup days={group.days} index={group.index} mobile={group} key={group.name}/>)}</div></>}
