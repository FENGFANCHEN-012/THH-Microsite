import {storiesV2,type CategorizedStory} from './collection';
// The four real stories (Figma Make: v2/mobileLaunchStories, Dec 2026). Used by the
// "More lives, more stories" strips; photos are our webp copies of the THH originals.
// The file names keep "Lee" / "Clement" / "Bobby": the Make CSS crops by img[src*="Lee"] etc.
export type MobileLaunchStory=CategorizedStory&{previewDescription?:string};
const pending=(id:string,displayName:string,daysFree:number,src:string,width:number,height:number):MobileLaunchStory=>({
 id,displayName,daysFree,...(id==='mobile-launch-lee'?{storyPage:'/stories/lee-cheng-loh',internalStoryLink:true}:{}),slug:'',title:'',summary:'',status:'published',categories:[],relatedStoryIds:[],
 thumbnail:{src,width,height,alt:`${displayName} portrait.`},
 previewDescription:({'mobile-launch-clement':'My life was restored and hope renewed.','mobile-launch-lee':'I found hope and purpose!','mobile-launch-bobby':'Never walk alone.'} as Record<string,string>)[id]
});
const jason=storiesV2.find(story=>story.id==='journey')!;
export const mobileLaunchStories:MobileLaunchStory[]=[
 {...jason,previewDescription:'From resident to chaplaincy: a journey of redemption and giving back.',thumbnail:{src:'/media/jason/jason-speaking-2560.webp',width:2560,height:1708,alt:'Jason Gwee speaking at a microphone.'}},
 pending('mobile-launch-clement','Clement Neo',600,'/media/stories/Clement-Neo.webp',1600,2133),
 pending('mobile-launch-lee','Lee Cheng Loh',7665,'/media/stories/Lee-Cheng-Loh.webp',1600,2133),
 pending('mobile-launch-bobby','Bobby Cheong',8760,'/media/stories/Bobby-Cheong.webp',1200,1600)
];
