// Jason Gwee's story page. Copy and images from Amber's Figma handoff
// (THH 40th Anniversary - Story Listing Design Handoff, "03 - Individual Story - Jason").
// A story is just an ordered list of template components (blocks); add, remove,
// repeat or reorder them here without touching the components themselves.
import type {Article} from './schema';

export const jasonArticle: Article = {
  fictional: false,
  person: 'Jason Gwee',
  title: 'A journey of giving back.',
  daysFree: 5840,
  introduction: "Jason Gwee's journey with The Helping Hand spans many years, marked by struggles, setbacks and, ultimately, a renewed sense of purpose.",
  hero: {src: '/media/jason/jason-speaking-2560.webp', width: 2560, height: 1708, alt: 'Jason Gwee speaking into a microphone, standing behind a music stand.'},
  blocks: [
    {id: 'begin-again-title', type: 'subheadline', text: 'A decision to begin again'},
    {id: 'begin-again', type: 'paragraph', paragraphs: [
      'His association with The Helping Hand began as a resident in 1997. After leaving the organisation in 2009, Jason went through another difficult chapter in his life, which eventually led to imprisonment in 2010. When he was released in 2011, he made a conscious decision to turn his life around.',
    ]},
    {id: 'rebuilding-title', type: 'subheadline', text: 'Rebuilding a life'},
    {id: 'rebuilding', type: 'paragraph', paragraphs: [
      'Determined to make a lasting change, Jason began rebuilding his life. He stayed away from his former ways, became involved in prison ministry as a volunteer, and found opportunities to encourage others who were going through similar struggles.',
    ]},
    {id: 'returning-title', type: 'subheadline', text: 'Returning to serve'},
    {id: 'returning', type: 'paragraph', paragraphs: [
      "Then, in 2018, an unexpected invitation opened a new chapter in his life. During a visit, The Helping Hand's then Executive Director asked if he would consider returning to the organisation. This time, however, it would be in a very different capacity – to serve and support residents as a Chinese-speaking Chaplain.",
      'Jason did not make the decision immediately. He asked for three months to reflect and pray. With encouragement and guidance from his church, he eventually felt led to return. He saw the invitation not merely as an opportunity to serve, but as a chance given by God to continue learning, helping others and growing in his own faith.',
    ]},
    {id: 'guitar-image', type: 'image', image: {src: '/media/jason/jason-guitar.webp', width: 2000, height: 1334, alt: 'Jason Gwee playing a guitar and singing into a microphone.', caption: 'Jason Gwee with a guitar and microphone.'}},
    {id: 'return', type: 'paragraph', paragraphs: [
      'Since returning in 2018, Jason has served as Assistant Chaplain, a role he has faithfully carried out for the past eight years. Having once walked the same path as the residents he now serves, he understands their struggles and the challenges of starting over. His own experience allows him to offer not just spiritual guidance, but also hope and the assurance that change is possible.',
      'Looking back, Jason describes his greatest transformation as the freedom to live without fear or constantly looking over his shoulder. Today, he enjoys a more meaningful life, spending time with his family and children, while embracing a renewed purpose in serving others.',
    ]},
    {id: 'portrait-image', type: 'image', image: {src: '/media/jason/jason-portrait.webp', width: 2040, height: 942, alt: 'Portrait of Jason Gwee.', caption: 'Jason now enjoys the freedom to live without fear'}},
    {id: 'transformation', type: 'paragraph', paragraphs: [
      "For Jason, this transformation is not something he could have achieved through his own strength alone. He is quick to acknowledge that it is through God's grace and his faith in Jesus Christ that he has been given a new life.",
      'His message to those who may feel trapped in a cycle of relapse, uncertainty or repeated setbacks is simple yet powerful:',
    ]},
    {id: 'quote', type: 'quoteReveal', name: 'Jason Gwee', quote: 'It is never too late to turn back to God. He is always there, waiting for you. No matter how many times you have fallen, you can always return to Him and begin again.'},
    {id: 'helper-title', type: 'subheadline', text: 'From helped to Helper'},
    {id: 'helper', type: 'paragraph', paragraphs: [
      "From a resident seeking a second chance to a Helper offering hope to others, Jason's journey reflects the heart of The Helping Hand's mission – restoring lives, renewing hope and transforming those who were once helped into people who can help others.",
    ]},
  ],
};
