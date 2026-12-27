import type {Image} from '../types';
import {STORIES_PATH} from '../routes';
import {StoryLinkLabel} from './StoryLinkLabel';
// "More lives, more stories" strip at the end of the Basic story template (Figma Make: basic/RelatedStories).
// Only the Basic-template variant is kept; the Enhanced variant is hidden for now (Amber, Nov 2026).
export type BasicRecommendation={id:string;title:string;description:string;image:Image;focus?:string;href?:string};
export function RelatedStories({collectionLink=false,collectionHref=STORIES_PATH,basicRecommendations}:{enhanced?:boolean;collectionLink?:boolean;collectionHref?:string;thumbnails?:Image[];basicRecommendations:BasicRecommendation[]}){
 return <section className="v2-related basic-recommendations" aria-labelledby="related-title"><header className="ab2-related-heading"><h2 id="related-title"><span>More lives,</span> <span>more stories</span></h2>{collectionLink&&<a href={collectionHref}><StoryLinkLabel>View all stories</StoryLinkLabel></a>}</header><div>{basicRecommendations.map(s=><article key={s.id}>{s.href?<a className="basic-recommendation-link" href={s.href} aria-labelledby={'recommended-'+s.id}><img style={s.focus?{objectPosition:s.focus}:undefined} src={s.image.src} width={s.image.width} height={s.image.height} alt="" loading="lazy"/><div className="basic-recommendation-copy"><h3 id={'recommended-'+s.id}>{s.title}</h3><p>{s.description}</p></div></a>:<><img style={s.focus?{objectPosition:s.focus}:undefined} src={s.image.src} width={s.image.width} height={s.image.height} alt={s.image.alt} loading="lazy"/><div className="basic-recommendation-copy"><h3>{s.title}</h3><p>{s.description}</p></div></>}</article>)}</div></section>;
}
