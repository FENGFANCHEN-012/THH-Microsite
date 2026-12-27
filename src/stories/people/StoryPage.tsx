// The one page every story uses. It draws a story file (src/content/stories/*.json) with the
// components of the Dec 2026 Figma Make; nothing here is specific to a person.
// Two arrangements exist in the design: stories with a gallery use Jason's, all others Lee's.
import {useEffect,useRef,type CSSProperties} from 'react';
import {relatedStories,storyPath,type Story} from '../../content/stories';
import type {StoryBlock,StoryPhoto} from '../../content/validateStory';
import {ContentBlocks} from '../basic/ContentBlocks';
import {BasicGalleryContext,StoryImage} from '../basic/Media';
import {RelatedStories,type BasicRecommendation} from '../basic/RelatedStories';
import {composeArticle} from '../basic/BasicAnniversaryPage';
import {useMotion} from '../basic/motion';
import type {ContentBlock} from '../basic/schema';
import {STORY_LISTING_HREF} from '../routes';
import {StoryHero} from './StoryHero';
import './people.css';

const image=(photo:StoryPhoto)=>({src:photo.file,alt:photo.alt});
const focus=(photo?:{focus?:string;phoneFocus?:string})=>({'--photo-focus':photo?.focus??'50% 50%','--photo-focus-phone':photo?.phoneFocus}) as CSSProperties;

function toBlock(block:StoryBlock,index:number):ContentBlock{
 const id=`story-block-${index+1}`;
 switch(block.type){
  case 'text':return{id,type:'paragraph',paragraphs:[block.text]};
  case 'heading':return{id,type:'subheadline',text:block.text};
  case 'quote':return{id,type:'quoteReveal',quote:block.text,name:''};
  case 'photo':return{id,type:'image',image:image(block)};
  case 'gallery':return{id,type:'image',presentation:'gallery',title:'',image:image(block.photos[0]),images:block.photos.map(image)};
 }
}

const recommendations=(story:Story):BasicRecommendation[]=>relatedStories(story).map(s=>({id:s.slug,title:s.name,description:s.description,image:image(s.photo),focus:s.photo.cardFocus??s.photo.focus,href:storyPath(s.slug)}));

const Hero=({story}:{story:Story})=><StoryHero photo={image(story.photo)} focus={story.photo.focus} phoneFocus={story.photo.phoneFocus} daysFree={story.daysFree} name={story.fullName??story.name} description={story.heroDescription??story.description}/>;

// Quotes are full-width bands; everything between two quotes shares one reading column.
function SimpleContent({content}:{content:StoryBlock[]}){
 const sections:{quote:boolean;items:{block:StoryBlock;index:number}[]}[]=[];
 content.forEach((block,index)=>{
  const quote=block.type==='quote',last=sections.at(-1);
  if(!quote&&last&&!last.quote)last.items.push({block,index});else sections.push({quote,items:[{block,index}]});
 });
 return <div className="ab2-story-content">{sections.map(({quote,items})=>quote
  ?<section key={items[0].index} className="ab2-run ab2-reflective-run lee-quote"><ContentBlocks blocks={[toBlock(items[0].block,items[0].index)]}/></section>
  :<div key={items[0].index} className="lee-body">{items.map(({block,index})=>block.type==='photo'
   ?<div key={index} className="lee-body-image" style={focus(block)}><StoryImage image={image(block)}/></div>
   :<ContentBlocks key={index} blocks={[toBlock(block,index)]}/>)}</div>)}</div>;
}

function GalleryContent({content}:{content:StoryBlock[]}){
 const blocks=content.map(toBlock);
 const wide=Object.fromEntries(blocks.filter(b=>b.type==='image').map(b=>[b.id,{mode:'photographic',width:'wide'} as const]));
 return <div className="ab2-story-content">{composeArticle(blocks,wide).map(run=>{
  const source=content[blocks.indexOf(run.blocks[0])];
  return <section key={run.key} className={`ab2-run ab2-${run.mode}-run ab2-width-${run.width}`} style={focus(source.type==='photo'?source:undefined)} data-composition={run.mode} data-module={run.blocks[0].type}><ContentBlocks blocks={run.blocks}/></section>})}</div>;
}

export function StoryPage({story}:{story:Story}){
 const root=useRef<HTMLDivElement>(null),motion=useMotion(),hasGallery=story.content.some(b=>b.type==='gallery');
 useEffect(()=>{const previous=document.title;document.title=[story.title,story.name,'The Helping Hand'].filter(Boolean).join(' · ');return()=>{document.title=previous}},[story]);
 // Photos and quotes fade in as they enter the viewport.
 useEffect(()=>{if(!hasGallery)return;const el=root.current!;el.dataset.motion=motion?'on':'off';const targets=[...el.querySelectorAll<HTMLElement>('.ab2-photographic-run,.ab2-reflective-run')];if(!motion){targets.forEach(node=>node.dataset.ab2Reveal='visible');return}const observer=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting){(entry.target as HTMLElement).dataset.ab2Reveal='visible';observer.unobserve(entry.target)}})},{threshold:.08});targets.forEach(node=>{node.dataset.ab2Reveal=node.getBoundingClientRect().top>innerHeight*.94?'waiting':'visible';if(node.dataset.ab2Reveal==='waiting')observer.observe(node)});return()=>observer.disconnect()},[motion,hasGallery]);
 return <div ref={root} className={`v2-site anniversary-article-v2 anniversary-basic-v2 ${hasGallery?'jason-basic-story':'lee-story lee-editorial-update'}`}><main id="v2-main">
  <div className="ab2-review-row"><a href={STORY_LISTING_HREF}>← All stories</a>{story.status==='draft'&&<strong>DRAFT: not on the live site</strong>}</div>
  <BasicGalleryContext.Provider value={!hasGallery}><article className="ab2-article">
   {hasGallery?<div className="lee-story jason-approved-hero"><Hero story={story}/></div>:<Hero story={story}/>}
   {hasGallery?<GalleryContent content={story.content}/>:<SimpleContent content={story.content}/>}
  </article><RelatedStories collectionHref={STORY_LISTING_HREF} collectionLink basicRecommendations={recommendations(story)}/></BasicGalleryContext.Provider>
 </main></div>;
}
