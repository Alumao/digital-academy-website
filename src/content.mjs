/**
 * Primary content-management file. Edit approved information here and run npm run build.
 * Arrays are intentionally empty until the Academy supplies verified records.
 */
export const academy = {
  name: 'Digital Academy Official',
  shortName: 'Digital Academy',
  brandMark: 'DA',
  tagline: 'Learn. Grow. Make a difference.',
  description:'An academy committed to education, empowerment and community development, supporting children and young people to develop their potential.',
  websiteUrl:'',
  contact:{email:'', phone:'', whatsapp:'', location:'', socials:[]},
  // Provide an approved HTTPS submission endpoint for each form after reviewing privacy/safeguarding.
  forms:{enquiryEndpoint:'', registrationEndpoint:''},
  profile:{
    introduction:'Digital Academy Official is dedicated to supporting the learning, personal development and empowerment of children and young people. Its proposed educational activities bring together knowledge, practical skills, well-being, cultural awareness and community engagement.',
    history:'',
    // Proposed editorial statements derived from the website proposal; replace after approval.
    statementsApproved:false,
    vision:'To help children and young people become empowered, confident contributors to their communities through learning and personal development.',
    mission:'To support the growth of children and young people through education, life skills, cultural awareness, well-being and community engagement.',
    values:['Education','Empowerment','Respect','Cultural awareness','Creativity','Community responsibility'],
    objectives:['Support academic and intellectual growth.','Promote personal, social and leadership development.','Encourage cultural awareness, well-being and practical skills.','Create opportunities for community engagement and collaboration.'],
    approach:'The proposed approach brings learning and personal development together through educational activities, group experiences, practical learning, cultural engagement and opportunities for young people to contribute positively to their communities.',
    leadership:[]
  },
  programmes:[
    {id:'academic',title:'Academic & intellectual development',description:'Support learning, intellectual curiosity, critical thinking and problem-solving through educational activities.',image:'learning',category:'Learning'},
    {id:'life-skills',title:'Personal development & life skills',description:'Encourage confidence, communication, self-awareness, discipline and responsible decision-making.',image:'leadership',category:'Personal growth'},
    {id:'social',title:'Social & relationship development',description:'Develop teamwork, cooperation, respect and healthy relationships through shared learning experiences.',image:'hero',category:'Relationships'},
    {id:'culture',title:'Cultural education & preservation',description:'Explore cultural identity, history, values and heritage while encouraging an appreciation of different cultures.',image:'culture',category:'Culture'},
    {id:'wellbeing',title:'Health & well-being',description:'Promote healthy habits, physical activities, personal hygiene and emotional well-being.',image:'outdoor',category:'Well-being'},
    {id:'holiday',title:'Holiday & extracurricular programmes',description:'Provide proposed opportunities for meaningful educational, recreational and cultural activities during school holidays.',image:'outdoor',category:'Enrichment'},
    {id:'leadership',title:'Leadership & talent development',description:'Support young people in discovering their talents, developing initiative and practising leadership.',image:'leadership',category:'Leadership'}
  ],
  impact:[
    {title:'Community empowerment',description:'Create opportunities for young people and communities to participate in learning and development.'},
    {title:'Outreach programmes',description:'Extend educational and developmental opportunities through community-focused initiatives.'},
    {title:'Youth & child development',description:'Support children and young people in gaining confidence, knowledge and practical skills.'},
    {title:'Community partnerships',description:'Encourage collaboration with people and organisations interested in community development.'},
    {title:'Social responsibility',description:'Promote responsible citizenship and encourage young people to contribute positively to society.'}
  ],
  support:[
    {id:'sponsor',title:'Sponsorship',description:'Discuss how organisations and individuals could help support Academy activities and programmes.'},
    {id:'donate',title:'Donations',description:'Enquire about approved ways to support educational and community-development initiatives.'},
    {id:'partner',title:'Strategic partnerships',description:'Explore collaboration with institutions and organisations that share the Academy’s purpose.'},
    {id:'education',title:'Educational support',description:'Discuss resources, expertise and educational opportunities that could benefit young people.'},
    {id:'community',title:'Community collaboration',description:'Explore community-development activities and ways of working together.'},
    {id:'volunteer',title:'Volunteering',description:'Express interest in volunteering, subject to the Academy’s approval and safeguarding requirements.'}
  ],
  events:[],
  news:[],
  stories:[],
  videos:[],
  gallery:[
    {image:'hero',title:'Learning together',category:'Learning'},
    {image:'learning',title:'Creative classroom activities',category:'Learning'},
    {image:'leadership',title:'Leadership and communication',category:'Development'},
    {image:'community',title:'Community engagement',category:'Community'},
    {image:'culture',title:'Cultural expression',category:'Culture'},
    {image:'outdoor',title:'Outdoor exploration',category:'Development'}
  ]
};
export const images={
  hero:{file:'hero.webp',alt:'Illustrative photograph of young learners in a bright academy courtyard',width:1672,height:941},
  learning:{file:'learning.webp',alt:'Illustrative photograph of children working on a creative learning project with a mentor',width:1536,height:1024},
  leadership:{file:'leadership.webp',alt:'Illustrative photograph of young learners practising communication in a small group',width:1672,height:941},
  community:{file:'community.webp',alt:'Illustrative photograph of young people and adults collaborating on community beautification',width:1672,height:941},
  culture:{file:'culture.webp',alt:'Illustrative photograph of young people participating in a cultural activity',width:1672,height:941},
  outdoor:{file:'outdoor.webp',alt:'Illustrative photograph of learners exploring science and nature outdoors',width:1536,height:1024}
};
