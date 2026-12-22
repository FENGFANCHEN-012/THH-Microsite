// The four real story pages (Figma Make "Story Listing — Basic Template (Latest)", Dec 2026):
// Lee Cheng Loh, Clement Neo, Bobby Cheong (one shared layout) and Jason Gwee (gallery + quote).
// Copy is the prototype's text; THH's Content Matrix still lists it as awaiting editor review.
// Our site header/footer replace the Make's CampaignHeader/CampaignFooter and review switcher.
import {useEffect,useRef} from 'react';
import {ContentBlocks} from '../basic/ContentBlocks';
import {BasicGalleryContext,StoryImage} from '../basic/Media';
import {RelatedStories,type BasicRecommendation} from '../basic/RelatedStories';
import {composeArticle} from '../basic/BasicAnniversaryPage';
import {useMotion} from '../basic/motion';
import type {ContentBlock} from '../basic/schema';
import type {Image} from '../types';
import {mobileLaunchStories} from '../v2/mobileLaunchStories';
import {STORY_LISTING_HREF,LEE_PATH,CLEMENT_PATH,BOBBY_PATH,JASON_PATH} from '../routes';
import {StoryHero} from './StoryHero';
import './people.css';

// "More lives, more stories": the story pages show Lee's line as "I have hope and purpose!"
// (the listing card says "I found…"), exactly as in the prototype.
const pageLinks:Record<string,string>={'mobile-launch-lee':LEE_PATH,'mobile-launch-clement':CLEMENT_PATH,'mobile-launch-bobby':BOBBY_PATH,journey:JASON_PATH};
const recommend=(ids:string[]):BasicRecommendation[]=>ids.map(id=>{const s=mobileLaunchStories.find(s=>s.id===id)!;return{id:s.id,title:s.displayName,description:id==='mobile-launch-lee'?'I have hope and purpose!':s.previewDescription!,image:s.thumbnail,href:pageLinks[id]}});
const paragraphs=(id:string,texts:string[]):ContentBlock[]=>texts.map((text,i)=>({id:`${id}-${i+1}`,type:'paragraph',paragraphs:[text]}));
const usePageTitle=(title:string)=>useEffect(()=>{const previous=document.title;document.title=title;return()=>{document.title=previous}},[title]);

type Person={className:string;title:string;hero:{photo:Image;daysFree:number;name:string;description:string};quote?:string;body:ContentBlock[];photo:Image;related:string[]};

const LEE_PHOTO={src:'/media/stories/Lee-Cheng-Loh.webp',width:1600,height:2133,alt:'Lee Cheng Loh standing outdoors with his arms folded.'};
const CLEMENT_PHOTO={src:'/media/stories/Clement-Neo.webp',width:1600,height:2133,alt:'Clement Neo standing outdoors beside leafy trees.'};
const BOBBY_PHOTO={src:'/media/stories/Bobby-Cheong.webp',width:1200,height:1600,alt:'Bobby Cheong standing outdoors with his hands clasped.'};

const LEE:Person={className:'lee-story lee-recommendation-crops lee-editorial-update',title:'Lee Cheng Loh',
 hero:{photo:LEE_PHOTO,daysFree:7665,name:'Lee Cheng Loh',description:'I have hope and purpose!'},
 quote:'My Church helped me persevere and restore my relationships with my family.',photo:LEE_PHOTO,related:['mobile-launch-clement','journey','mobile-launch-bobby'],
 body:paragraphs('lee-body',[
  'Trouble with the law for Cheng Loh began in childhood, followed by repeated imprisonment and involvement in selling drugs. He spent much of his time away from his family and wanted to make a positive change when he was released but struggled to make it last.',
  'In 2005, he arrived at The Helping Hand where he was welcomed with kindness and acceptance from church volunteers. He realised that change meant giving things up like smoking, drinking, gambling and the friendships that drew him towards his former life.',
  'Today, Cheng Loh enjoys his life with his wife, daughters, and the home they share. When he goes out with his daughter, she still holds his hand and keeps him updated on her life - a closeness that he continues to be grateful for.',
  'He expresses his gratitude by looking out for newer residents, sharing his experiences and offering encouragement where he can.'
 ])};

const CLEMENT:Person={className:'lee-story clement-story clement-editorial-update',title:'Clement Neo',
 hero:{photo:CLEMENT_PHOTO,daysFree:600,name:'Clement Neo',description:'My life was restored and hope renewed.'},
 photo:CLEMENT_PHOTO,related:['mobile-launch-lee','journey','mobile-launch-bobby'],
 body:paragraphs('clement',[
  'Clement was only fifteen when he started taking drugs after joining a gang. It became a lifelong addiction, leading to five prison sentences and thirteen years behind bars. Despite this, his parents continued to hope that he would be able to rebuild his life.',
  'In 2025, Clement entered The Helping Hand, taking his first steps towards rebuilding his life. Through healthy daily routines, Bible study and morning devotions, he gradually found stability, renewed strength and a deeper faith to guide him forward.',
  'The Helping Hand is like family to me. It is more than a community. It is a place where we walk alongside one another, care for each other and face life’s challenges together. I have also come to understand the importance of family in a way I never did before. Losing my mother recently brought deep regret for the years I failed to be the son I should have been. I cannot change the past, but I can choose how I live today. With my father still by my side, I want to make every moment count, to be present for him, care for him and honour him while I still can.',
  'Clement is currently working at The Helping Hand (THH) while pursuing a course in Business Studies, taking meaningful steps towards building a brighter future.'
 ])};

const BOBBY:Person={className:'lee-story bobby-story bobby-editorial-update',title:'Bobby Cheong',
 hero:{photo:BOBBY_PHOTO,daysFree:8760,name:'Bobby Cheong Kum Tin',description:'Never walk alone.'},
 photo:BOBBY_PHOTO,related:['mobile-launch-lee','journey','mobile-launch-clement'],
 body:paragraphs('bobby',[
  'To this day, Bobby vividly remembers his mother crouching on the floor, picking up the coins his sister had thrown at him. It was Chinese New Year, and he had once again asked his family for money to feed his addiction. Years of addiction had brought pain and disappointment to his family, yet his mother never stopped caring for him. However, his sisters detested him. He felt hurt and bitter towards his sister, unable to look beyond what he saw as rejection.',
  'In 2002, he returned where a new chapter of hope and transformation began. Over time, THH also became a place of belonging, where Bobby formed lasting friendships and found a supportive community. After two years, he returned to THH as a staff helper and stayed on.',
  'He is married and shares a home with his wife and two sisters. The family relationships once strained by addiction are now an important source of love, strength and stability.',
  'His story is not only one of freedom from addiction, but also of a family finding its way back to one another. Today, he has been free from drugs for 24 years.'
 ])};

// Lee / Clement / Bobby: hero → (quote) → two paragraphs → photo → remaining paragraphs → recommendations.
function PersonStory({person}:{person:Person}){
 usePageTitle(`${person.title} · The Helping Hand`);
 const quote:ContentBlock[]=person.quote?[{id:'quote-opening',type:'quoteReveal',quote:person.quote,name:''}]:[];
 return <div className={`v2-site anniversary-article-v2 anniversary-basic-v2 ${person.className}`}><main id="v2-main"><div className="ab2-review-row"><a href={STORY_LISTING_HREF}>← All stories</a></div><BasicGalleryContext.Provider value={true}><article className="ab2-article"><StoryHero {...person.hero}/><div className="ab2-story-content">{quote.length>0&&<section className="ab2-run ab2-reflective-run lee-quote"><ContentBlocks blocks={quote}/></section>}<div className="lee-body"><ContentBlocks blocks={person.body.slice(0,2)}/><div className="lee-body-image"><StoryImage image={person.photo}/></div><ContentBlocks blocks={person.body.slice(2)}/></div></div></article><RelatedStories collectionHref={STORY_LISTING_HREF} collectionLink basicRecommendations={recommend(person.related)}/></BasicGalleryContext.Provider></main></div>;
}
export const LeeChengLohStory=()=><PersonStory person={LEE}/>;
export const ClementNeoStory=()=><PersonStory person={CLEMENT}/>;
export const BobbyCheongStory=()=><PersonStory person={BOBBY}/>;

// ── Jason Gwee ──────────────────────────────────────────────────────────────
const speaking={src:'/media/jason/jason-speaking-2560.webp',width:2560,height:1708,alt:'Jason Gwee speaking into a microphone, standing behind a music stand.'};
const guitar={src:'/media/jason/jason-guitar.webp',width:2000,height:1334,alt:'Jason Gwee with an acoustic guitar at a microphone, with other musicians behind him.'};
// Phone photo with a "Galaxy A55 5G" watermark bottom-left: our copy is cropped to drop it.
const portrait={src:'/media/jason/jason-portrait-clean.webp',width:1740,height:942,alt:'Jason Gwee seated in a dark The Helping Hand polo shirt against a pale wall.'};
const jasonText=[
 'Sometimes, the greatest testimony of a transformed life is the ability to help others find their way to a new beginning.',
 "Jason Gwee's journey with The Helping Hand spans many years, marked by struggles, setbacks and, ultimately, a renewed sense of purpose.",
 'His association with The Helping Hand began as a resident in 1997. After leaving the organisation in 2009, Jason went through another difficult chapter in his life, which eventually led to imprisonment in 2010. When he was released in 2011, he made a conscious decision to turn his life around.',
 'Determined to make a lasting change, Jason began rebuilding his life. He stayed away from his former ways, became involved in prison ministry as a volunteer, and found opportunities to encourage others who were going through similar struggles.',
 "Then, in 2018, an unexpected invitation opened a new chapter in his life. During a visit, The Helping Hand's then Executive Director asked if he would consider returning to the organisation. This time, however, it would be in a very different capacity – to serve and support residents as a Chinese-speaking Chaplain.",
 'Jason did not make the decision immediately. He asked for three months to reflect and pray. With encouragement and guidance from his church, he eventually felt led to return. He saw the invitation not merely as an opportunity to serve, but as a chance given by God to continue learning, helping others and growing in his own faith.',
 'Since returning in 2018, Jason has served as Assistant Chaplain, a role he has faithfully carried out for the past eight years. Having once walked the same path as the residents he now serves, he understands their struggles and the challenges of starting over. His own experience allows him to offer not just spiritual guidance, but also hope and the assurance that change is possible.',
 'Looking back, Jason describes his greatest transformation as the freedom to live without fear or constantly looking over his shoulder. Today, he enjoys a more meaningful life, spending time with his family and children, while embracing a renewed purpose in serving others.',
 "For Jason, this transformation is not something he could have achieved through his own strength alone. He is quick to acknowledge that it is through God's grace and his faith in Jesus Christ that he has been given a new life.",
 'His message to those who may feel trapped in a cycle of relapse, uncertainty or repeated setbacks is simple yet powerful:',
 "From a resident seeking a second chance to a Helper offering hope to others, Jason's journey reflects the heart of The Helping Hand's mission – restoring lives, renewing hope and transforming those who were once helped into people who can help others."
];
const p=(i:number):ContentBlock=>({id:`jason-paragraph-${i+1}`,type:'paragraph',paragraphs:[jasonText[i]]});
const jasonBlocks:ContentBlock[]=[
 p(0),p(1),p(2),p(3),p(4),p(5),
 {id:'jason-serving',type:'image',presentation:'gallery',title:'',image:guitar,images:[guitar,speaking]},
 p(6),p(7),
 {id:'thh-community',type:'image',image:portrait},
 p(8),p(9),
 {id:'reflection',type:'quoteReveal',quote:'It is never too late to turn back to God. He is always there, waiting for you. No matter how many times you have fallen, you can always return to Him and begin again.',name:'Jason Gwee'},
 p(10)
];
const jasonChoices={'jason-serving':{mode:'photographic',width:'wide'},'thh-community':{mode:'photographic',width:'wide'}} as const;
export function JasonStory(){
 const root=useRef<HTMLDivElement>(null),motion=useMotion();
 usePageTitle('A Second Chance to Serve Others · Jason Gwee · The Helping Hand');
 // Photo and quote runs fade in as they enter the viewport (same as the Basic template).
 useEffect(()=>{const el=root.current!;el.dataset.motion=motion?'on':'off';const targets=[...el.querySelectorAll<HTMLElement>('.ab2-photographic-run:not(.ab2-native-run),.ab2-reflective-run')];if(!motion){targets.forEach(node=>node.dataset.ab2Reveal='visible');return}const observer=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting){(entry.target as HTMLElement).dataset.ab2Reveal='visible';observer.unobserve(entry.target)}})},{threshold:.08});targets.forEach(node=>{node.dataset.ab2Reveal=node.getBoundingClientRect().top>innerHeight*.94?'waiting':'visible';if(node.dataset.ab2Reveal==='waiting')observer.observe(node)});return()=>observer.disconnect()},[motion]);
 return <div ref={root} className="v2-site anniversary-article-v2 anniversary-basic-v2 jason-basic-story" data-story-hero="compact"><main id="v2-main"><div className="ab2-review-row"><a href={STORY_LISTING_HREF}>← All stories</a><span>JASON GWEE</span></div><article className="ab2-article" data-protagonist="Jason Gwee" data-fictional="false"><div className="lee-story jason-approved-hero"><StoryHero photo={speaking} daysFree={5840} name="Jason Gwee" description="From resident to chaplaincy, a journey of redemption and giving back."/></div><div className="ab2-story-content">{composeArticle(jasonBlocks,jasonChoices).map(run=><section key={run.key} className={`ab2-run ab2-${run.mode}-run ab2-width-${run.width}`} data-composition={run.mode} data-module={run.blocks[0].type}><ContentBlocks blocks={run.blocks}/></section>)}</div></article><RelatedStories collectionHref={STORY_LISTING_HREF} collectionLink basicRecommendations={recommend(['mobile-launch-lee','mobile-launch-clement','mobile-launch-bobby'])}/></main></div>;
}
