import { useState, useEffect, useRef } from "react";

// ─── MOCK DATA ─────────────────────────────────────────────────────────────
const USERS = [
  { id:1, name:"Zara Williams", username:"zaraw", initials:"ZW", bio:"Living my best life ✨ | Creator | Connector | ATL native forever 🍑", location:"Atlanta, GA", avatarGrad:"linear-gradient(135deg,#FF6B9D,#FF8E53)", profileBg:"#FFF0FA", coverGrad:"linear-gradient(135deg,#FF6B9D 0%,#FFB347 50%,#FF6B9D 100%)", topFriends:[2,3,4,5,6,7,8,9], friends:[2,3,4,5,6,7,8,9,10], isPrivate:false, music:"Jhené Aiko – Triggered (Freestyle)", joined:"March 2024", postCount:234, followers:1847, following:312, accent:"#FF6B9D", online:true },
  { id:2, name:"Marcus Johnson", username:"marcusj", initials:"MJ", bio:"Chef 👨‍🍳 | Food is culture | Houston raised 🌶️", location:"Houston, TX", avatarGrad:"linear-gradient(135deg,#43E97B,#38F9D7)", profileBg:"#F0FFF8", coverGrad:"linear-gradient(135deg,#43E97B,#38F9D7)", topFriends:[1,3,5,7], friends:[1,3,5,7,8], isPrivate:false, music:"Burna Boy – Last Last", joined:"January 2024", postCount:89, followers:542, following:198, accent:"#43E97B", online:true },
  { id:3, name:"Aaliyah Roberts", username:"aaliyahr", initials:"AR", bio:"Artist 🎨 | Poet | Dreamer | Detroit forever 💙", location:"Detroit, MI", avatarGrad:"linear-gradient(135deg,#A78BFA,#F472B6)", profileBg:"#FAF0FF", coverGrad:"linear-gradient(135deg,#A78BFA,#F472B6,#FB923C)", topFriends:[1,2,4,6,8], friends:[1,2,4,6,8,9], isPrivate:false, music:"SZA – Kill Bill", joined:"April 2024", postCount:167, followers:921, following:445, accent:"#A78BFA", online:false },
  { id:4, name:"DeShawn Carter", username:"deshaunc", initials:"DC", bio:"Entrepreneur 💼 | Motivator | Building generational wealth 🚀", location:"Chicago, IL", avatarGrad:"linear-gradient(135deg,#3B82F6,#06B6D4)", profileBg:"#F0F8FF", coverGrad:"linear-gradient(135deg,#3B82F6,#06B6D4)", topFriends:[1,5,6,7], friends:[1,3,5,6,7,10], isPrivate:true, music:"JAY-Z – Empire State of Mind", joined:"February 2024", postCount:56, followers:2341, following:89, accent:"#3B82F6", online:true },
  { id:5, name:"Imani Thompson", username:"imanit", initials:"IT", bio:"Natural hair ✨ | Wellness coach | Holistic living 🌿", location:"Brooklyn, NY", avatarGrad:"linear-gradient(135deg,#F59E0B,#EF4444)", profileBg:"#FFFBF0", coverGrad:"linear-gradient(135deg,#F59E0B,#FB923C,#EF4444)", topFriends:[1,2,3,6,7,8], friends:[1,2,3,6,7,8], isPrivate:false, music:"Erykah Badu – On & On", joined:"May 2024", postCount:312, followers:4521, following:234, accent:"#F59E0B", online:true },
  { id:6, name:"Kai Bennett", username:"kaib", initials:"KB", bio:"Music producer 🎵 | Vibes only | Creating the soundtrack 🎶", location:"Los Angeles, CA", avatarGrad:"linear-gradient(135deg,#EC4899,#8B5CF6)", profileBg:"#FFF0F8", coverGrad:"linear-gradient(135deg,#EC4899,#8B5CF6,#3B82F6)", topFriends:[1,4,5,7,8], friends:[1,4,5,7,8,9,10], isPrivate:false, music:"Frank Ocean – Nights", joined:"March 2024", postCount:445, followers:8923, following:567, accent:"#EC4899", online:false },
  { id:7, name:"Nia Jackson", username:"niaj", initials:"NJ", bio:"Educator 📚 | Community advocate | Philly stand up 🤎", location:"Philadelphia, PA", avatarGrad:"linear-gradient(135deg,#10B981,#3B82F6)", profileBg:"#F0FFF9", coverGrad:"linear-gradient(135deg,#10B981,#3B82F6)", topFriends:[1,2,3,5], friends:[1,2,3,5,6,9], isPrivate:false, music:"India.Arie – Brown Skin", joined:"June 2024", postCount:78, followers:634, following:421, accent:"#10B981", online:true },
  { id:8, name:"Tyrese Morgan", username:"tyresem", initials:"TM", bio:"Fitness coach 💪 | Health is wealth | 5AM club ⏰", location:"Miami, FL", avatarGrad:"linear-gradient(135deg,#F97316,#FBBF24)", profileBg:"#FFFBF0", coverGrad:"linear-gradient(135deg,#F97316,#FBBF24)", topFriends:[2,4,5,6], friends:[1,2,4,5,6,10], isPrivate:false, music:"Kendrick Lamar – HUMBLE.", joined:"January 2024", postCount:521, followers:12847, following:892, accent:"#F97316", online:true },
  { id:9, name:"Simone Davis", username:"simoned", initials:"SD", bio:"Fashion designer 👗 | Style is self expression | NYC via ATL 🌆", location:"New York, NY", avatarGrad:"linear-gradient(135deg,#F43F5E,#FB923C)", profileBg:"#FFF5F7", coverGrad:"linear-gradient(135deg,#F43F5E,#FB923C,#FBBF24)", topFriends:[1,3,5,7,8], friends:[1,3,5,6,7,8], isPrivate:false, music:"Beyoncé – Formation", joined:"April 2024", postCount:892, followers:31200, following:1234, accent:"#F43F5E", online:false },
  { id:10, name:"Jordan Hayes", username:"jordanh", initials:"JH", bio:"Travel blogger ✈️ | 47 countries | Living freely 🌍", location:"Seattle, WA", avatarGrad:"linear-gradient(135deg,#06B6D4,#6366F1)", profileBg:"#F0FAFF", coverGrad:"linear-gradient(135deg,#06B6D4,#6366F1)", topFriends:[1,6,7,8], friends:[1,4,6,7,8], isPrivate:true, music:"H.E.R. – Focus", joined:"February 2024", postCount:1205, followers:18903, following:2341, accent:"#06B6D4", online:true },
];

const INIT_POSTS = [
  { id:1, userId:2, content:"Just dropped my new jerk chicken recipe y'all! The secret is in the marinade 🔥 Three hours of slow marinating changes EVERYTHING. #FoodIsLife #CaribbeanFusion #CookingWithLove #ChefMarcus", likes:["1","3","5","7","8"], comments:[{id:1,userId:5,text:"Omg WHEN are you posting the full recipe?? 😩 #RecipeRequest",time:"2h"},{id:2,userId:1,text:"Marcus never misses! 🙌 The food community eats WELL with you around.",time:"1h"}], time:"3 hours ago", emoji:"🍗", tag:"Food" },
  { id:2, userId:5, content:"Hot oil treatment + protein treatment = THRIVING natural hair ✨ My 4C coils are absolutely POPPING today. Who needs a detailed hair care routine breakdown? Drop a 🙋🏾‍♀️ below! #NaturalHair #4CHair #HairCare #Melanin", likes:["1","2","3","6","7","8","9"], comments:[{id:1,userId:9,text:"YESS give us the breakdown sis! 🙋🏾‍♀️ #NaturalHairGoals",time:"1h"},{id:2,userId:3,text:"Your hair is EVERYTHING 🙋🏾‍♀️",time:"45m"}], time:"5 hours ago", emoji:null, tag:"Beauty" },
  { id:3, userId:6, content:"New beat dropped at midnight 🎵🔥 This one hits different — neo-soul meets trap. Who's in the studio this weekend? Let's collab! DM me. #ProducerLife #NewMusic #BeatMaker #HipHop", likes:["1","4","5","8","10"], comments:[{id:1,userId:8,text:"Kai always coming through!! 🔥 Send me the file bro.",time:"30m"}], time:"8 hours ago", emoji:"🎵", tag:"Music" },
  { id:4, userId:1, content:"Atlanta nights hit different 🌆✨ Nothing like the energy in this city. If you're in ATL this weekend — Melaninville meet-up at Ponce City Market Saturday 7PM! Tag who needs to be there! #Atlanta #ATL #MelaninvilleATL #Community", likes:["2","3","4","5","6","7","8","9","10"], comments:[{id:1,userId:3,text:"I'll be there!! Driving up from Detroit just for this 🙌",time:"2h"},{id:2,userId:7,text:"Can't wait to finally meet everyone! #ATLMeetup",time:"1h"},{id:3,userId:5,text:"Already got my outfit ready 💅",time:"40m"}], time:"12 hours ago", emoji:"🌆", tag:"Events" },
  { id:5, userId:7, content:"Today's reminder: Your education is your armor. Keep reading, keep learning, keep growing. 📚 Currently reading 'The Between World of Vikram Lall' — a masterpiece. What are y'all reading? #BookRecommendation #ReadingCommunity #BlackExcellence", likes:["1","2","3","4","5","9"], comments:[{id:1,userId:4,text:"Facts! Knowledge is the greatest investment 💯 #BookClub",time:"3h"}], time:"1 day ago", emoji:"📚", tag:"Education" },
  { id:6, userId:8, content:"Morning grind never stops 💪 5AM workout complete — chest and back day. Remember: your body is your temple. Treat it accordingly. Who else is up early getting it in? #FitLife #MorningWorkout #HealthIsWealth #5AMClub", likes:["4","5","6","10"], comments:[{id:1,userId:4,text:"That 5AM club hits different 💪 Respect!",time:"6h"}], time:"1 day ago", emoji:null, tag:"Fitness" },
];

const INIT_EVENTS = [
  { id:1, userId:1, title:"Melaninville ATL Meetup", date:"2026-04-05", time:"7:00 PM", location:"Ponce City Market, Atlanta, GA", description:"Our first official Melaninville meetup in ATL! Come meet your online fam IRL. Food, music, vibes, and amazing people. 21+ event. Free before 8PM.", attendees:[1,2,3,5,7,9], category:"Social", color:"#FF6B9D" },
  { id:2, userId:6, title:"Underground Music Showcase", date:"2026-04-12", time:"9:00 PM", location:"The Bomb Factory, Dallas, TX", description:"A night celebrating independent Black artists. Live performances, networking, and beats all night long. Come support!", attendees:[6,8,4,10], category:"Music", color:"#8B5CF6" },
  { id:3, userId:9, title:"Melanin & Moguls Fashion Show", date:"2026-04-20", time:"6:00 PM", location:"Brooklyn Navy Yard, NY", description:"Celebrating Black designers, stylists, and models. An evening of culture, fashion, art, and community celebration.", attendees:[9,5,1,3,7], category:"Fashion", color:"#F43F5E" },
  { id:4, userId:5, title:"Natural Hair Summit 2026", date:"2026-05-02", time:"10:00 AM", location:"Howard University, Washington DC", description:"Full day celebrating natural hair with workshops, vendors, and speakers sharing their journey and expertise.", attendees:[5,1,3,7,9], category:"Wellness", color:"#10B981" },
  { id:5, userId:7, title:"Black Book Club: Monthly Meeting", date:"2026-04-08", time:"3:00 PM", location:"Virtual (Zoom)", description:"Monthly book club. This month: 'Homegoing' by Yaa Gyasi. All welcome — bring your thoughts and a hot drink!", attendees:[7,1,2,3,4,5], category:"Education", color:"#3B82F6" },
  { id:6, userId:8, title:"Community Fitness Day", date:"2026-04-15", time:"8:00 AM", location:"Piedmont Park, Atlanta, GA", description:"Free outdoor workout session for everyone. Bring water, good energy, and your workout gear. All levels welcome!", attendees:[8,4,6,10], category:"Fitness", color:"#F97316" },
];

const ROOMS = [
  { id:"lounge", name:"The Lounge 🛋️", desc:"General vibes & daily conversation", users:[1,2,3,5,8], color:"#FF6B9D" },
  { id:"music", name:"Music & Arts 🎵", desc:"Talk music, share art, get inspired", users:[6,4,10,8], color:"#8B5CF6" },
  { id:"food", name:"Food & Recipes 🍽️", desc:"Share recipes, restaurants & foodie finds", users:[2,5,7,9], color:"#43E97B" },
  { id:"events", name:"Events & Meetups 📅", desc:"Plan and discuss upcoming events", users:[1,3,5,7,9], color:"#06B6D4" },
  { id:"wellness", name:"Wellness & Health 🌿", desc:"Mental health, fitness, holistic living", users:[5,8,7,3], color:"#10B981" },
  { id:"business", name:"Business & Finance 💼", desc:"Entrepreneurship, investing, building wealth", users:[4,1,10,9], color:"#3B82F6" },
  { id:"dating", name:"Love & Relationships 💕", desc:"Dating talk, advice & love stories", users:[1,3,5,9,7], color:"#F43F5E" },
  { id:"sports", name:"Sports Talk 🏀", desc:"Games, scores, debates & fantasy", users:[8,4,6,10,2], color:"#F97316" },
];

const INIT_MSGS = {
  lounge:[
    {id:1,userId:5,text:"Good morning Melaninville!! ☀️ How is everyone doing today? #GoodMorning",time:"9:02 AM"},
    {id:2,userId:2,text:"Morning Imani! Blessed and highly favored 🙏 Starting the day with gratitude!",time:"9:05 AM"},
    {id:3,userId:8,text:"Already crushed my workout, feeling unstoppable today 💪 #MorningMotivation",time:"9:08 AM"},
    {id:4,userId:1,text:"Y'all the Atlanta meetup is almost here!! So excited 😭❤️ #ATLMeetup",time:"9:15 AM"},
    {id:5,userId:3,text:"Zara!! I've been COUNTING the days. What should I wear 😩 #FashionCrisis",time:"9:17 AM"},
    {id:6,userId:9,text:"Aaliyah don't worry I got you 😂 DM me and we'll coordinate 👗 #Twinning",time:"9:20 AM"},
    {id:7,userId:7,text:"This community is so wholesome 🥹 Love y'all! #MelaninvilleFamily",time:"9:35 AM"},
  ],
  music:[
    {id:1,userId:6,text:"New Kendrick album is FIRE. Change my mind. #KendrickLamar #HipHop",time:"8:30 AM"},
    {id:2,userId:4,text:"No debate needed, generational talent 🔥 #GOAT",time:"8:35 AM"},
    {id:3,userId:10,text:"Been listening to Burna Boy on repeat all week #Afrobeats",time:"9:00 AM"},
  ],
  food:[
    {id:1,userId:2,text:"Finally perfected my grandmother's oxtail recipe 🙌 took 3 years! #SoulFood",time:"10:00 AM"},
    {id:2,userId:7,text:"Marcus!! Please share — we NEED this 😭 #RecipeRequest",time:"10:05 AM"},
    {id:3,userId:5,text:"My mama's sweet potato pie recipe is elite 🥧 #Baking",time:"10:30 AM"},
  ],
  events:[
    {id:1,userId:1,text:"Who's confirmed for the ATL meetup?? We need a headcount! #ATLMeetup",time:"9:30 AM"},
    {id:2,userId:3,text:"ME! Driving up from Detroit for this one 🙌 #RoadTrip",time:"9:32 AM"},
    {id:3,userId:5,text:"Me and my girls are coming! Can't wait 💕 #MelaninvilleMeetup",time:"9:45 AM"},
  ],
  wellness:[
    {id:1,userId:5,text:"Daily reminder to drink your water, take your vitamins, and REST 💧 #WellnessWednesday",time:"8:00 AM"},
    {id:2,userId:8,text:"And MOVE your body! Even a 20 min walk changes everything #HealthFirst",time:"8:10 AM"},
  ],
  business:[{id:1,userId:4,text:"Starting a business with $0? Start with your skills. #Entrepreneurship #BuildWealth",time:"7:45 AM"}],
  dating:[],
  sports:[
    {id:1,userId:8,text:"That game last night was WILD 😤 Did y'all watch?? #NBA",time:"7:00 AM"},
    {id:2,userId:4,text:"Don't get me started — that 4th quarter call was terrible 😤 #Refs",time:"7:15 AM"},
  ],
};

const MEDIA = [
  {emoji:"🌆",label:"ATL Nights",user:1,likes:47,desc:"The city that never sleeps 🌃 #Atlanta",color:"#FF6B9D"},
  {emoji:"🍽️",label:"Sunday Brunch",user:2,likes:89,desc:"Brunch hits different on Sundays #FoodIsLife",color:"#43E97B"},
  {emoji:"🎵",label:"Studio Session",user:6,likes:134,desc:"Late nights making magic 🎵 #ProducerLife",color:"#8B5CF6"},
  {emoji:"✨",label:"Natural Hair",user:5,likes:203,desc:"4C coils poppin today! #NaturalHair",color:"#F59E0B"},
  {emoji:"🎨",label:"New Art Drop",user:3,likes:67,desc:"Fresh off the canvas 🎨 #BlackArt",color:"#A78BFA"},
  {emoji:"💪",label:"Workout Done",user:8,likes:92,desc:"5AM grind 💪 #Fitness",color:"#F97316"},
  {emoji:"👗",label:"Fashion Week",user:9,likes:312,desc:"Behind the scenes 🎬 #Fashion",color:"#F43F5E"},
  {emoji:"📚",label:"Reading Corner",user:7,likes:45,desc:"Lost in a good book 📚 #Reading",color:"#3B82F6"},
  {emoji:"✈️",label:"Bali Sunrise",user:10,likes:278,desc:"Country 47 ✈️ #Travel #Wanderlust",color:"#06B6D4"},
  {emoji:"🍗",label:"Jerk Chicken",user:2,likes:156,desc:"Recipe coming soon! 🔥 #CookingWithLove",color:"#43E97B"},
  {emoji:"🌸",label:"Spring Vibes",user:3,likes:88,desc:"Blooming just like me 🌸 #Spring",color:"#EC4899"},
  {emoji:"🏀",label:"Game Night",user:8,likes:61,desc:"Courts were LIVE last night #Sports",color:"#F97316"},
];

const PALETTE = ["#FF6B9D","#8B5CF6","#F59E0B","#43E97B","#06B6D4","#F43F5E","#10B981","#3B82F6"];

export default function Melaninville() {
  const [view, setView] = useState("home");
  const [viewingUserId, setViewingUserId] = useState(null);
  const CU_ID = 1;
  const [users] = useState(USERS);
  const [posts, setPosts] = useState(INIT_POSTS);
  const [events, setEvents] = useState(INIT_EVENTS);
  const [msgs, setMsgs] = useState(INIT_MSGS);
  const [activeRoom, setActiveRoom] = useState("lounge");
  const [newPost, setNewPost] = useState("");
  const [roomMsg, setRoomMsg] = useState("");
  const [expandedPost, setExpandedPost] = useState(null);
  const [commentText, setCommentText] = useState({});
  const [showCreateEvent, setShowCreateEvent] = useState(false);
  const [newEvt, setNewEvt] = useState({title:"",date:"",time:"",location:"",description:"",category:"Social"});
  const [friendReqs, setFriendReqs] = useState([]);
  const [showSettings, setShowSettings] = useState(false);
  const [notif, setNotif] = useState(null);
  const [expandedMedia, setExpandedMedia] = useState(null);
  const [mediaCmt, setMediaCmt] = useState("");
  const [mediaCmts, setMediaCmts] = useState({});
  const [profileBg, setProfileBg] = useState("#FFF0FA");
  const [isPrivate, setIsPrivate] = useState(false);
  const [profileMusic, setProfileMusic] = useState("Jhené Aiko – Triggered (Freestyle)");
  const [profileBio, setProfileBio] = useState("Living my best life ✨ | Creator | Connector | ATL native forever 🍑");
  const [searchQ, setSearchQ] = useState("");
  const chatEndRef = useRef(null);

  const cu = users.find(u => u.id === CU_ID);
  const vu = viewingUserId ? users.find(u => u.id === viewingUserId) : {...cu, isPrivate, music:profileMusic, bio:profileBio, profileBg};
  const getU = id => users.find(u => u.id === parseInt(id));

  useEffect(() => {
    const link = document.createElement("link");
    link.href = "https://fonts.googleapis.com/css2?family=Fredoka:wght@400;500;600;700&family=Nunito:wght@400;500;600;700;800;900&display=swap";
    link.rel = "stylesheet"; document.head.appendChild(link);
    const s = document.createElement("style");
    s.textContent = `
      *{box-sizing:border-box;margin:0;padding:0;}
      ::-webkit-scrollbar{width:6px;}::-webkit-scrollbar-track{background:#F8F0FF;}
      ::-webkit-scrollbar-thumb{background:linear-gradient(#FF6B9D,#8B5CF6);border-radius:3px;}
      .pop:hover{transform:translateY(-2px);filter:brightness(1.04);}
      .cpop:hover{transform:translateY(-3px);box-shadow:0 14px 44px rgba(0,0,0,0.12)!important;}
      .htag{font-weight:800;cursor:pointer;background:linear-gradient(135deg,#FF6B9D,#8B5CF6);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;}
      .htag:hover{opacity:0.75;}
      @keyframes up{from{opacity:0;transform:translateY(18px);}to{opacity:1;transform:translateY(0);}}
      @keyframes blink{0%,100%{opacity:1}50%{opacity:0.35}}
      @keyframes toast{0%{opacity:0;transform:translateY(50px);}12%{opacity:1;transform:translateY(0);}82%{opacity:1;}100%{opacity:0;transform:translateY(50px);}}
      @keyframes rain{0%{background-position:0% 50%}50%{background-position:100% 50%}100%{background-position:0% 50%}}
      .fadein{animation:up 0.3s ease forwards;}
      .blink{animation:blink 2s infinite;}
      .toast{animation:toast 3.5s ease forwards;}
      input[type=date],input[type=time]{color-scheme:light;}
      select option{background:#fff;color:#333;}
      button{transition:all 0.15s ease!important;}
    `;
    document.head.appendChild(s);
    return () => { try{document.head.removeChild(link);document.head.removeChild(s);}catch(e){} };
  }, []);

  useEffect(() => { chatEndRef.current?.scrollIntoView({behavior:"smooth"}); }, [msgs, activeRoom]);

  const toast = msg => { setNotif(msg); setTimeout(()=>setNotif(null),3500); };
  const navTo = (v, uid=null) => { setView(v); setViewingUserId(uid); };

  const fmtHash = text => {
    if (!text) return "";
    return text.split(/(#\w+)/g).map((p, i) =>
      p.startsWith("#") ? <span key={i} className="htag">{p}</span> : p
    );
  };

  const likePost = id => setPosts(prev => prev.map(p => p.id===id ? {...p, likes:p.likes.includes(String(CU_ID))?p.likes.filter(l=>l!==String(CU_ID)):[...p.likes,String(CU_ID)]} : p));
  const commentPost = id => {
    const t = commentText[id]||""; if(!t.trim()) return;
    setPosts(prev => prev.map(p => p.id===id ? {...p,comments:[...p.comments,{id:Date.now(),userId:CU_ID,text:t,time:"just now"}]} : p));
    setCommentText(prev => ({...prev,[id]:""}));
  };
  const doPost = () => {
    if(!newPost.trim()) return;
    setPosts(prev => [{id:Date.now(),userId:CU_ID,content:newPost,likes:[],comments:[],time:"just now",emoji:null,tag:"Post"},...prev]);
    setNewPost(""); toast("🎉 Post shared with your community!");
  };
  const sendRoom = () => {
    if(!roomMsg.trim()) return;
    const m={id:Date.now(),userId:CU_ID,text:roomMsg,time:new Date().toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"})};
    setMsgs(prev=>({...prev,[activeRoom]:[...(prev[activeRoom]||[]),m]})); setRoomMsg("");
  };
  const createEvt = () => {
    if(!newEvt.title.trim()) return;
    setEvents(prev=>[{id:Date.now(),userId:CU_ID,...newEvt,attendees:[CU_ID],color:PALETTE[Math.floor(Math.random()*PALETTE.length)]},...prev]);
    setShowCreateEvent(false); setNewEvt({title:"",date:"",time:"",location:"",description:"",category:"Social"});
    toast("🎉 Event created!");
  };
  const rsvp = id => { setEvents(prev=>prev.map(e=>e.id===id?{...e,attendees:e.attendees.includes(CU_ID)?e.attendees.filter(a=>a!==CU_ID):[...e.attendees,CU_ID]}:e)); toast("✅ RSVP updated!"); };
  const addFriend = uid => { if(friendReqs.includes(uid)) return; setFriendReqs(prev=>[...prev,uid]); toast(`👋 Friend request sent to ${getU(uid)?.name.split(" ")[0]}!`); };

  // Styles
  const C = { bg:"#FDF5FF", white:"#ffffff", border:"#EDE0FF", text:"#2D1B69", mid:"#6B4F9E", muted:"#A990C8", green:"#22C55E" };
  const card = (x={}) => ({ background:"#fff", border:`1.5px solid ${C.border}`, borderRadius:20, padding:18, marginBottom:14, boxShadow:"0 2px 16px rgba(139,92,246,0.07)", ...x });
  const inp = (x={}) => ({ background:"#FAF5FF", border:`1.5px solid ${C.border}`, borderRadius:14, padding:"9px 14px", color:C.text, fontSize:14, outline:"none", fontFamily:"'Nunito',sans-serif", width:"100%", ...x });
  const pill = (bg,x={}) => ({ background:bg, border:"none", borderRadius:50, color:"#fff", padding:"8px 20px", cursor:"pointer", fontWeight:800, fontSize:13, fontFamily:"'Nunito',sans-serif", boxShadow:`0 4px 14px ${typeof bg==="string"&&bg.startsWith("#")?bg+"55":"rgba(255,107,157,0.35)"}`, ...x });
  const outline = (c,x={}) => ({ background:"transparent", border:`2px solid ${c}`, borderRadius:50, color:c, padding:"7px 18px", cursor:"pointer", fontWeight:800, fontSize:13, fontFamily:"'Nunito',sans-serif", ...x });

  const Av = ({user,sz=40,onClick,ring=false}) => (
    <div onClick={onClick} style={{ width:sz,height:sz,borderRadius:"50%",flexShrink:0, background:user.avatarGrad||"linear-gradient(135deg,#FF6B9D,#8B5CF6)", display:"flex",alignItems:"center",justifyContent:"center", color:"#fff",fontWeight:900,fontSize:sz*0.33, cursor:onClick?"pointer":"default", border:ring?"3px solid #fff":"none", boxShadow:ring?`0 0 0 2.5px ${user.accent||"#FF6B9D"},0 4px 12px rgba(0,0,0,0.1)`:"0 2px 8px rgba(0,0,0,0.08)", fontFamily:"'Fredoka',sans-serif",userSelect:"none",transition:"transform 0.15s", }}>{user.initials}</div>
  );

  // Header
  const Header = () => (
    <header style={{position:"sticky",top:0,zIndex:200,background:"#fff",borderBottom:`2px solid ${C.border}`,padding:"0 20px",height:64,display:"flex",alignItems:"center",justifyContent:"space-between",boxShadow:"0 4px 24px rgba(139,92,246,0.08)"}}>
      <div style={{display:"flex",alignItems:"center",gap:18}}>
        <div style={{cursor:"pointer"}} onClick={()=>navTo("home")}>
          <div style={{fontFamily:"'Fredoka',sans-serif",fontSize:27,fontWeight:700,background:"linear-gradient(135deg,#FF6B9D,#8B5CF6,#43E97B,#06B6D4,#FF6B9D)",backgroundSize:"300% 300%",animation:"rain 5s ease infinite",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",backgroundClip:"text",lineHeight:1}}>Melaninville</div>
          <div style={{fontSize:9,fontWeight:800,color:C.muted,letterSpacing:3,textTransform:"uppercase",marginTop:-2}}>✦ YOUR HAPPY PLACE ✦</div>
        </div>
        <div style={{position:"relative"}}>
          <input style={{...inp({width:220,borderRadius:24,padding:"8px 16px 8px 36px",fontSize:13})}} placeholder="Search people, #hashtags…" value={searchQ} onChange={e=>setSearchQ(e.target.value)} />
          <span style={{position:"absolute",left:12,top:"50%",transform:"translateY(-50%)",fontSize:13,pointerEvents:"none"}}>🔍</span>
        </div>
      </div>
      <nav style={{display:"flex",alignItems:"center",gap:4}}>
        {[["🏠","home"],["💬","chat"],["📅","events"],["🖼️","media"],["👥","people"]].map(([ic,v])=>(
          <button key={v} className="pop" onClick={()=>navTo(v)} style={{background:view===v?"linear-gradient(135deg,#FF6B9D18,#8B5CF618)":"transparent",border:view===v?`1.5px solid ${C.border}`:"1.5px solid transparent",color:view===v?"#8B5CF6":C.muted,padding:"7px 12px",borderRadius:14,cursor:"pointer",fontSize:19,fontFamily:"'Nunito',sans-serif"}}>{ic}</button>
        ))}
        <div style={{width:1,height:26,background:C.border,margin:"0 4px"}} />
        <button className="pop" onClick={()=>toast("🔔 No new notifications")} style={{background:"none",border:"none",cursor:"pointer",fontSize:20,padding:"4px 8px"}}>🔔</button>
        <div className="pop" onClick={()=>{setViewingUserId(null);navTo("profile");}} style={{cursor:"pointer",marginLeft:4}}><Av user={cu} sz={36} ring /></div>
      </nav>
    </header>
  );

  // Sidebar
  const Sidebar = () => (
    <aside style={{width:210,background:C.white,borderRight:`2px solid ${C.border}`,position:"sticky",top:64,height:"calc(100vh - 64px)",overflow:"auto",flexShrink:0,padding:"14px 0"}}>
      <div style={{padding:"0 14px 14px",borderBottom:`1.5px solid ${C.border}`,marginBottom:8}}>
        <div style={{display:"flex",alignItems:"center",gap:10,cursor:"pointer"}} onClick={()=>{setViewingUserId(null);navTo("profile");}}>
          <div style={{position:"relative"}}>
            <Av user={cu} sz={46} ring />
            <div className="blink" style={{position:"absolute",bottom:1,right:1,width:12,height:12,borderRadius:"50%",background:C.green,border:"2px solid #fff"}} />
          </div>
          <div>
            <div style={{fontWeight:800,fontSize:13,color:C.text,fontFamily:"'Fredoka',sans-serif"}}>{cu.name}</div>
            <div style={{fontSize:11,color:C.muted}}>@{cu.username}</div>
          </div>
        </div>
        <div style={{display:"flex",gap:14,marginTop:10}}>
          {[[cu.followers.toLocaleString(),"followers"],[cu.following,"following"]].map(([v,l])=>(
            <div key={l} style={{fontSize:11,color:C.muted}}><span style={{color:"#8B5CF6",fontWeight:800}}>{v}</span> {l}</div>
          ))}
        </div>
      </div>
      {[["🏠","Home","home"],["👤","My Profile","profile"],["💬","Chat Rooms","chat"],["📅","Events","events"],["🖼️","Media","media"],["👥","People","people"],["⚙️","Settings","settings"]].map(([ic,lb,v])=>(
        <div key={v} className="pop" onClick={()=>{if(v==="settings")setShowSettings(true);else{if(v==="profile")setViewingUserId(null);navTo(v);}}} style={{display:"flex",alignItems:"center",gap:10,padding:"10px 16px",cursor:"pointer",transition:"all 0.15s",background:view===v?"linear-gradient(90deg,#FF6B9D12,#8B5CF612)":"transparent",borderLeft:`4px solid ${view===v?cu.accent:"transparent"}`,color:view===v?"#8B5CF6":C.mid,fontSize:13,fontWeight:view===v?800:500,borderRadius:"0 12px 12px 0",marginRight:8}}>
          <span style={{fontSize:16}}>{ic}</span><span style={{fontFamily:"'Nunito',sans-serif"}}>{lb}</span>
        </div>
      ))}
      <div style={{padding:"14px 16px 0",borderTop:`1.5px solid ${C.border}`,marginTop:10}}>
        <div style={{fontSize:10,fontWeight:800,color:C.muted,textTransform:"uppercase",letterSpacing:1.5,marginBottom:10}}>🟢 Online Now</div>
        {users.filter(u=>u.online&&u.id!==CU_ID).slice(0,5).map(u=>(
          <div key={u.id} style={{display:"flex",alignItems:"center",gap:8,marginBottom:10,cursor:"pointer"}} onClick={()=>navTo("profile",u.id)}>
            <div style={{position:"relative"}}><Av user={u} sz={28} /><div className="blink" style={{position:"absolute",bottom:0,right:0,width:8,height:8,borderRadius:"50%",background:C.green,border:"1.5px solid #fff"}} /></div>
            <span style={{fontSize:12,color:C.mid,fontWeight:600}}>{u.name.split(" ")[0]}</span>
          </div>
        ))}
      </div>
    </aside>
  );

  // Right bar
  const RightBar = () => (
    <aside style={{width:255,background:C.white,borderLeft:`2px solid ${C.border}`,position:"sticky",top:64,height:"calc(100vh - 64px)",overflow:"auto",flexShrink:0,padding:14}}>
      <div style={{marginBottom:20}}>
        <div style={{fontSize:10,fontWeight:800,color:C.muted,textTransform:"uppercase",letterSpacing:1.5,marginBottom:10}}>🔥 Trending</div>
        {["#MelaninvilleATL","#NaturalHair","#BlackExcellence","#FoodIsLife","#ATLMeetup","#SupportBlackBusiness","#4CHair","#ProducerLife"].map((tag,i)=>(
          <div key={i} style={{padding:"6px 0",borderBottom:`1px solid ${C.border}`,cursor:"pointer"}}>
            <div className="htag" style={{fontSize:13}}>{tag}</div>
            <div style={{fontSize:10,color:C.muted}}>{147+i*73} posts</div>
          </div>
        ))}
      </div>
      <div style={{marginBottom:20}}>
        <div style={{fontSize:10,fontWeight:800,color:C.muted,textTransform:"uppercase",letterSpacing:1.5,marginBottom:10}}>📅 Coming Up</div>
        {events.slice(0,3).map(ev=>(
          <div key={ev.id} onClick={()=>navTo("events")} style={{background:`${ev.color}15`,border:`1.5px solid ${ev.color}40`,borderRadius:14,padding:"10px 12px",marginBottom:8,cursor:"pointer"}}>
            <div style={{fontSize:12,fontWeight:800,color:C.text}}>{ev.title}</div>
            <div style={{fontSize:11,color:ev.color,marginTop:2,fontWeight:700}}>{new Date(ev.date+"T00:00:00").toLocaleDateString("en-US",{month:"short",day:"numeric"})} · {ev.time}</div>
            <div style={{fontSize:11,color:C.muted}}>{ev.attendees.length} going</div>
          </div>
        ))}
      </div>
      <div>
        <div style={{fontSize:10,fontWeight:800,color:C.muted,textTransform:"uppercase",letterSpacing:1.5,marginBottom:10}}>💡 Suggested</div>
        {users.filter(u=>u.id!==CU_ID&&!cu.friends.includes(u.id)).slice(0,3).map(u=>(
          <div key={u.id} style={{display:"flex",alignItems:"center",gap:8,marginBottom:12}}>
            <Av user={u} sz={34} onClick={()=>navTo("profile",u.id)} />
            <div style={{flex:1}}>
              <div onClick={()=>navTo("profile",u.id)} style={{fontSize:12,fontWeight:700,color:C.text,cursor:"pointer"}}>{u.name}</div>
              <div style={{fontSize:10,color:C.muted}}>{u.followers.toLocaleString()} followers</div>
            </div>
            <button className="pop" onClick={()=>addFriend(u.id)} style={pill(u.accent||"#FF6B9D",{padding:"5px 10px",fontSize:11})}>{friendReqs.includes(u.id)?"✓":"+"}</button>
          </div>
        ))}
      </div>
    </aside>
  );

  // Home feed
  const HomeFeed = () => (
    <div className="fadein">
      <div style={{...card(),background:"linear-gradient(135deg,#FFF5FB,#F5F0FF,#F0FBFF)",border:"1.5px solid #E8D5FF"}}>
        <div style={{display:"flex",gap:12,marginBottom:12}}>
          <Av user={cu} sz={46} ring />
          <textarea style={{...inp({resize:"none",height:80,borderRadius:16,flex:1,background:"#fff",lineHeight:1.5})}} placeholder={`What's on your mind, ${cu.name.split(" ")[0]}? ✨ Use #hashtags!`} value={newPost} onChange={e=>setNewPost(e.target.value)} onKeyDown={e=>e.key==="Enter"&&e.ctrlKey&&doPost()} />
        </div>
        <div style={{display:"flex",alignItems:"center",justifyContent:"space-between"}}>
          <div style={{display:"flex",gap:4}}>
            {[["📷","Photo"],["🎬","Video"],["😊","Feeling"],["#️⃣","Tag"]].map(([ic,lb])=>(
              <button key={lb} className="pop" style={{background:C.border,border:"none",color:C.mid,padding:"5px 10px",borderRadius:10,cursor:"pointer",fontSize:12,fontWeight:700,fontFamily:"'Nunito',sans-serif"}}>{ic} {lb}</button>
            ))}
          </div>
          <button className="pop" onClick={doPost} style={pill("linear-gradient(135deg,#FF6B9D,#8B5CF6)",{boxShadow:"0 4px 16px #FF6B9D50"})}>Share Post ✨</button>
        </div>
      </div>

      {posts.map(post=>{
        const auth=getU(post.userId); if(!auth) return null;
        const liked=post.likes.includes(String(CU_ID));
        const open=expandedPost===post.id;
        const tagColor={"Food":"#43E97B","Music":"#8B5CF6","Events":"#FF6B9D","Beauty":"#F43F5E","Education":"#3B82F6","Fitness":"#F97316","Post":"#06B6D4"}[post.tag]||"#8B5CF6";
        return (
          <div key={post.id} className="cpop fadein" style={{...card(),transition:"all 0.2s"}}>
            {post.tag&&<div style={{display:"inline-block",background:`${tagColor}20`,color:tagColor,borderRadius:20,padding:"2px 10px",fontSize:11,fontWeight:800,marginBottom:8}}>{post.tag}</div>}
            <div style={{display:"flex",gap:12,marginBottom:10}}>
              <Av user={auth} sz={46} ring onClick={()=>navTo("profile",auth.id)} />
              <div style={{flex:1}}>
                <div style={{display:"flex",alignItems:"baseline",gap:8,flexWrap:"wrap"}}>
                  <span onClick={()=>navTo("profile",auth.id)} style={{fontFamily:"'Fredoka',sans-serif",fontSize:16,fontWeight:600,color:C.text,cursor:"pointer"}}>{auth.name}</span>
                  <span style={{fontSize:11,color:C.muted}}>@{auth.username}</span>
                  <span style={{fontSize:11,color:C.muted,marginLeft:"auto"}}>{post.time}</span>
                </div>
                {post.emoji&&<div style={{margin:"10px 0",height:160,borderRadius:16,background:`linear-gradient(135deg,${tagColor}22,${tagColor}44)`,border:`1.5px solid ${tagColor}33`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:70}}>{post.emoji}</div>}
                <p style={{fontSize:14,lineHeight:1.65,color:"#4A3060",marginTop:6}}>{fmtHash(post.content)}</p>
              </div>
            </div>
            <div style={{display:"flex",gap:4,padding:"10px 0",borderTop:`1.5px solid ${C.border}`,borderBottom:`1.5px solid ${C.border}`,marginBottom:10}}>
              {[[liked?"❤️":"🤍",`${post.likes.length} Likes`,()=>likePost(post.id),liked?"#EF4444":""],["💬",`${post.comments.length} Comments`,()=>setExpandedPost(open?null:post.id),""],["🔗","Share",()=>toast("🔗 Link copied!"),""],["🔖","Save",()=>toast("🔖 Saved!"),""]].map(([ic,lb,fn,col],i)=>(
                <button key={i} className="pop" onClick={fn} style={{background:col?`${col}15`:"transparent",border:"none",color:col||C.muted,padding:"5px 10px",borderRadius:10,cursor:"pointer",fontSize:12,fontWeight:700,fontFamily:"'Nunito',sans-serif"}}>{ic} {lb}</button>
              ))}
            </div>
            {(open?post.comments:post.comments.slice(0,1)).map(c=>{
              const cmtr=getU(c.userId); if(!cmtr) return null;
              return (
                <div key={c.id} style={{display:"flex",gap:8,marginBottom:8}}>
                  <Av user={cmtr} sz={28} onClick={()=>navTo("profile",cmtr.id)} />
                  <div style={{background:`${C.border}60`,borderRadius:14,padding:"7px 13px",flex:1}}>
                    <span onClick={()=>navTo("profile",cmtr.id)} style={{fontFamily:"'Fredoka',sans-serif",fontSize:13,color:cmtr.accent,cursor:"pointer",marginRight:6}}>{cmtr.name}</span>
                    <span style={{fontSize:13,color:"#4A3060"}}>{fmtHash(c.text)}</span>
                    <span style={{fontSize:10,color:C.muted,marginLeft:8}}>{c.time}</span>
                  </div>
                </div>
              );
            })}
            {post.comments.length>1&&!open&&<button onClick={()=>setExpandedPost(post.id)} style={{background:"none",border:"none",fontSize:12,color:"#8B5CF6",fontWeight:700,cursor:"pointer",fontFamily:"'Nunito',sans-serif",padding:"2px 0"}}>View all {post.comments.length} comments ↓</button>}
            <div style={{display:"flex",gap:8,marginTop:8}}>
              <Av user={cu} sz={28} />
              <input style={{...inp({borderRadius:20,height:36,padding:"6px 14px",flex:1})}} placeholder="Add a comment… #hashtags welcome!" value={commentText[post.id]||""} onChange={e=>setCommentText(p=>({...p,[post.id]:e.target.value}))} onKeyDown={e=>e.key==="Enter"&&commentPost(post.id)} />
            </div>
          </div>
        );
      })}
    </div>
  );

  // Profile
  const ProfileView = () => {
    const user=vu; if(!user) return null;
    const isOwn=!viewingUserId||viewingUserId===CU_ID;
    const isFriend=cu.friends.includes(user.id);
    const sent=friendReqs.includes(user.id);
    const topFriendUsers=(user.topFriends||[]).map(id=>getU(id)).filter(Boolean);
    const userPosts=posts.filter(p=>p.userId===user.id);
    return (
      <div className="fadein">
        <div style={{background:user.coverGrad||user.avatarGrad,borderRadius:"20px 20px 0 0",height:200,position:"relative",overflow:"hidden"}}>
          <div style={{position:"absolute",inset:0,backgroundImage:"radial-gradient(circle at 25% 75%,rgba(255,255,255,0.18),transparent 50%),radial-gradient(circle at 75% 25%,rgba(255,255,255,0.12),transparent 50%)"}} />
          {["✨","🎵","💫","🌸","⭐","🎨","🦋","🌈"].map((e,i)=>(
            <div key={i} style={{position:"absolute",fontSize:20,opacity:0.22,top:`${10+i*11}%`,left:`${5+i*14}%`,transform:`rotate(${i*18}deg)`}}>{e}</div>
          ))}
          <div style={{position:"absolute",bottom:12,left:12,background:"rgba(255,255,255,0.93)",backdropFilter:"blur(12px)",borderRadius:16,padding:"9px 14px",display:"flex",alignItems:"center",gap:10,border:"1.5px solid rgba(255,255,255,0.8)",boxShadow:"0 4px 20px rgba(0,0,0,0.1)"}}>
            <div style={{fontSize:20}}>🎵</div>
            <div>
              <div style={{fontSize:9,fontWeight:800,color:user.accent||"#8B5CF6",letterSpacing:1,textTransform:"uppercase"}}>Now Playing</div>
              <div style={{fontSize:11,color:C.text,fontWeight:700}}>{isOwn?profileMusic:user.music}</div>
            </div>
            {["⏮","▶️","⏭"].map((b,i)=><button key={i} style={{background:"none",border:"none",cursor:"pointer",fontSize:12}}>{b}</button>)}
          </div>
          {isOwn
            ?<button className="pop" onClick={()=>setShowSettings(true)} style={{...outline("#fff",{position:"absolute",top:12,right:12,fontSize:12})}}>✏️ Edit Profile</button>
            :<div style={{position:"absolute",top:12,right:12,display:"flex",gap:8}}>
              <button className="pop" onClick={()=>!isFriend&&!sent&&addFriend(user.id)} style={pill(isFriend?"#22C55E":"linear-gradient(135deg,#FF6B9D,#8B5CF6)")}>{isFriend?"✓ Friends":sent?"⏳ Pending":"+ Add Friend"}</button>
              <button className="pop" onClick={()=>toast("🔗 Profile link copied!")} style={outline("#fff",{fontSize:12})}>🔗 Share</button>
            </div>
          }
        </div>

        <div style={{background:isOwn?profileBg:(user.profileBg||"#FFF0FA"),border:`1.5px solid ${C.border}`,borderTop:`3px solid ${user.accent||"#FF6B9D"}`,padding:"0 22px 18px"}}>
          <div style={{display:"flex",alignItems:"flex-end",gap:16,marginTop:-44}}>
            <div style={{position:"relative"}}>
              <div style={{width:88,height:88,borderRadius:"50%",background:user.avatarGrad,display:"flex",alignItems:"center",justifyContent:"center",fontSize:30,fontWeight:700,color:"#fff",border:"4px solid #fff",boxShadow:`0 0 0 3px ${user.accent||"#FF6B9D"},0 6px 20px rgba(0,0,0,0.12)`,fontFamily:"'Fredoka',sans-serif"}}>{user.initials}</div>
              {user.online&&<div className="blink" style={{position:"absolute",bottom:4,right:4,width:16,height:16,borderRadius:"50%",background:C.green,border:"3px solid #fff"}} />}
            </div>
            <div style={{paddingBottom:4,flex:1}}>
              <h1 style={{fontFamily:"'Fredoka',sans-serif",fontSize:24,fontWeight:700,color:C.text,lineHeight:1.1}}>{user.name}</h1>
              <div style={{color:user.accent||"#FF6B9D",fontSize:13,marginTop:2,fontWeight:700}}>@{user.username} · 📍 {user.location}</div>
              {(isOwn?isPrivate:user.isPrivate)&&<span style={{display:"inline-block",background:"#F0E4FF",border:`1px solid ${C.border}`,borderRadius:6,padding:"2px 8px",fontSize:11,color:"#8B5CF6",marginTop:4}}>🔒 Private Profile</span>}
            </div>
            <div style={{display:"flex",gap:20,textAlign:"center",paddingBottom:4}}>
              {[["Posts",user.postCount],["Followers",user.followers.toLocaleString()],["Following",user.following]].map(([l,v])=>(
                <div key={l}><div style={{fontFamily:"'Fredoka',sans-serif",fontSize:20,fontWeight:700,color:user.accent||"#8B5CF6"}}>{v}</div><div style={{fontSize:11,color:C.muted}}>{l}</div></div>
              ))}
            </div>
          </div>
          <p style={{color:"#4A3060",fontSize:14,marginTop:12,lineHeight:1.6}}>{isOwn?profileBio:user.bio}</p>
          <div style={{fontSize:12,color:C.muted,marginTop:4}}>Joined {user.joined}</div>
        </div>

        {(!isOwn&&user.isPrivate&&!isFriend)
          ?<div style={{background:"#FFF5FF",border:`1.5px solid ${C.border}`,borderTop:"none",borderRadius:"0 0 20px 20px",padding:"60px 40px",textAlign:"center"}}>
            <div style={{fontSize:52}}>🔒</div>
            <div style={{color:C.text,fontSize:20,fontWeight:700,marginTop:16,fontFamily:"'Fredoka',sans-serif"}}>This profile is private</div>
            <div style={{color:C.muted,fontSize:14,marginTop:8}}>Send {user.name.split(" ")[0]} a friend request to view their profile.</div>
          </div>
          :<div style={{display:"grid",gridTemplateColumns:"270px 1fr",border:`1.5px solid ${C.border}`,borderTop:"none",borderRadius:"0 0 20px 20px",overflow:"hidden"}}>
            <div style={{background:`${isOwn?profileBg:user.profileBg||"#FFF0FA"}cc`,borderRight:`1.5px solid ${C.border}`,padding:18}}>
              <Sec title="About Me" a={user.accent}>
                <p style={{fontSize:13,color:"#4A3060",lineHeight:1.65}}>{isOwn?profileBio:user.bio}</p>
                <div style={{marginTop:6,fontSize:12,color:C.muted}}>📍 {user.location}</div>
              </Sec>
              <Sec title="Top Friends" a={user.accent}>
                <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:8}}>
                  {topFriendUsers.slice(0,8).map(fr=>(
                    <div key={fr.id} style={{textAlign:"center",cursor:"pointer"}} onClick={()=>navTo("profile",fr.id)}>
                      <Av user={fr} sz={40} ring />
                      <div style={{fontSize:9,color:C.muted,marginTop:4,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{fr.name.split(" ")[0]}</div>
                    </div>
                  ))}
                </div>
              </Sec>
              <Sec title="Photos" a={user.accent}>
                <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:5}}>
                  {[...Array(6)].map((_,i)=>(
                    <div key={i} style={{aspectRatio:"1",borderRadius:10,cursor:"pointer",background:`linear-gradient(${120+i*30}deg,${PALETTE[i]}33,${PALETTE[i]}66)`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:22,border:`1.5px solid ${PALETTE[i]}33`}}>
                      {["🌆","🎵","✨","🍽️","🎨","💫"][i]}
                    </div>
                  ))}
                </div>
              </Sec>
              <Sec title="Interests" a={user.accent}>
                {["Music","Food","Fashion","Travel"].map((tag,i)=>(
                  <span key={tag} style={{display:"inline-block",background:`${PALETTE[i]}20`,border:`1.5px solid ${PALETTE[i]}50`,borderRadius:20,padding:"3px 10px",fontSize:11,color:PALETTE[i],fontWeight:700,margin:"2px 3px 2px 0"}}>{tag}</span>
                ))}
              </Sec>
            </div>
            <div style={{background:"#FEFBFF",padding:18}}>
              <Sec title={`${isOwn?"My":"📣"} Wall`} a={user.accent}>
                {!isOwn&&<div style={{display:"flex",gap:8,marginBottom:14}}><Av user={cu} sz={30} /><input style={{...inp({borderRadius:20,padding:"7px 14px",fontSize:13,flex:1})}} placeholder={`Write on ${user.name.split(" ")[0]}'s wall…`} /></div>}
                {userPosts.length===0
                  ?<div style={{color:C.muted,fontSize:14}}>No posts yet 🌱</div>
                  :userPosts.map(post=>(
                    <div key={post.id} style={{background:"#fff",border:`1.5px solid ${C.border}`,borderRadius:14,padding:14,marginBottom:10,boxShadow:"0 2px 10px rgba(0,0,0,0.04)"}}>
                      {post.emoji&&<div style={{fontSize:26,marginBottom:6}}>{post.emoji}</div>}
                      <p style={{fontSize:13,color:"#4A3060",lineHeight:1.55}}>{fmtHash(post.content)}</p>
                      <div style={{display:"flex",gap:14,marginTop:8,fontSize:12,color:C.muted}}>
                        <span onClick={()=>likePost(post.id)} style={{cursor:"pointer",color:post.likes.includes(String(CU_ID))?"#EF4444":C.muted}}>{post.likes.includes(String(CU_ID))?"❤️":"🤍"} {post.likes.length}</span>
                        <span>💬 {post.comments.length}</span>
                        <span style={{marginLeft:"auto"}}>{post.time}</span>
                      </div>
                    </div>
                  ))
                }
              </Sec>
            </div>
          </div>
        }
      </div>
    );
  };

  const Sec = ({title,children,a="#8B5CF6"}) => (
    <div style={{marginBottom:18}}>
      <h3 style={{fontFamily:"'Fredoka',sans-serif",color:a,fontSize:15,marginBottom:8,paddingBottom:6,borderBottom:`2px solid ${a}30`}}>{title}</h3>
      {children}
    </div>
  );

  // Chat rooms
  const ChatView = () => {
    const room=ROOMS.find(r=>r.id===activeRoom);
    const roomMsgs=msgs[activeRoom]||[];
    return (
      <div className="fadein" style={{display:"flex",height:"calc(100vh - 106px)",border:`1.5px solid ${C.border}`,borderRadius:20,overflow:"hidden",boxShadow:"0 4px 30px rgba(139,92,246,0.09)"}}>
        <div style={{width:200,background:"#FAF5FF",borderRight:`1.5px solid ${C.border}`,overflow:"auto",flexShrink:0}}>
          <div style={{padding:"14px 14px 10px",borderBottom:`1.5px solid ${C.border}`}}>
            <div style={{fontFamily:"'Fredoka',sans-serif",background:"linear-gradient(135deg,#FF6B9D,#8B5CF6)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",backgroundClip:"text",fontSize:17,fontWeight:700}}>Chat Rooms</div>
            <div style={{fontSize:10,color:C.muted}}>Old school vibes ✨</div>
          </div>
          {ROOMS.map(r=>{
            const n=r.users.filter(uid=>users.find(u=>u.id===uid&&u.online)).length;
            return (
              <div key={r.id} onClick={()=>setActiveRoom(r.id)} style={{padding:"11px 14px",cursor:"pointer",borderLeft:`4px solid ${activeRoom===r.id?r.color:"transparent"}`,background:activeRoom===r.id?`${r.color}15`:"transparent",transition:"all 0.15s"}}>
                <div style={{fontWeight:700,fontSize:12,color:activeRoom===r.id?r.color:C.mid}}>{r.name}</div>
                <div style={{fontSize:10,color:C.muted,marginTop:1}}>{r.desc}</div>
                <div style={{fontSize:10,color:C.green,marginTop:2}}>● {n} online</div>
              </div>
            );
          })}
        </div>

        <div style={{flex:1,display:"flex",flexDirection:"column",background:"#FEFCFF",minWidth:0}}>
          <div style={{padding:"11px 18px",borderBottom:`1.5px solid ${C.border}`,background:"#fff",display:"flex",alignItems:"center",gap:10}}>
            <div style={{width:36,height:36,borderRadius:12,background:`${room?.color}25`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:18}}>{room?.name.split(" ")[0]}</div>
            <div>
              <div style={{fontFamily:"'Fredoka',sans-serif",fontWeight:600,color:C.text,fontSize:15}}>{room?.name}</div>
              <div style={{fontSize:11,color:C.muted}}>{room?.desc} · use #hashtags!</div>
            </div>
          </div>
          <div style={{flex:1,overflow:"auto",padding:"16px 18px"}}>
            {roomMsgs.length===0&&<div style={{color:C.muted,textAlign:"center",fontSize:14,marginTop:40}}>Be the first to say something! 🎉</div>}
            {roomMsgs.map(m=>{
              const auth=getU(m.userId); if(!auth) return null;
              const isMe=m.userId===CU_ID;
              return (
                <div key={m.id} style={{display:"flex",gap:8,marginBottom:14,flexDirection:isMe?"row-reverse":"row",alignItems:"flex-start"}}>
                  <Av user={auth} sz={30} onClick={()=>navTo("profile",auth.id)} />
                  <div style={{maxWidth:"70%"}}>
                    <div style={{fontSize:10,color:C.muted,marginBottom:2,textAlign:isMe?"right":"left"}}>{isMe?"You":auth.name} · {m.time}</div>
                    <div style={{background:isMe?`linear-gradient(135deg,${auth.accent||"#FF6B9D"},${auth.accent||"#8B5CF6"})`:"#fff",color:isMe?"#fff":"#4A3060",padding:"9px 14px",fontSize:13,lineHeight:1.5,borderRadius:isMe?"16px 4px 16px 16px":"4px 16px 16px 16px",border:isMe?"none":`1.5px solid ${C.border}`,boxShadow:"0 2px 8px rgba(0,0,0,0.05)"}}>{fmtHash(m.text)}</div>
                  </div>
                </div>
              );
            })}
            <div ref={chatEndRef} />
          </div>
          <div style={{padding:"10px 16px",borderTop:`1.5px solid ${C.border}`,background:"#fff",display:"flex",gap:8}}>
            <input style={{...inp({flex:1,borderRadius:24,height:40})}} placeholder={`Message ${room?.name}… use #hashtags!`} value={roomMsg} onChange={e=>setRoomMsg(e.target.value)} onKeyDown={e=>e.key==="Enter"&&sendRoom()} />
            <button className="pop" onClick={sendRoom} style={{...pill("linear-gradient(135deg,#FF6B9D,#8B5CF6)",{borderRadius:"50%",width:40,height:40,padding:0,fontSize:16})}}>➤</button>
          </div>
        </div>

        <div style={{width:140,background:"#FAF5FF",borderLeft:`1.5px solid ${C.border}`,padding:12,overflow:"auto",flexShrink:0}}>
          <div style={{fontSize:10,fontWeight:800,color:C.muted,textTransform:"uppercase",letterSpacing:1,marginBottom:10}}>In Room</div>
          {(room?.users||[]).map(uid=>{
            const u=getU(uid); if(!u) return null;
            return (
              <div key={uid} onClick={()=>navTo("profile",uid)} style={{display:"flex",alignItems:"center",gap:6,marginBottom:10,cursor:"pointer"}}>
                <div style={{position:"relative"}}><Av user={u} sz={26} />{u.online&&<div style={{position:"absolute",bottom:0,right:0,width:7,height:7,borderRadius:"50%",background:C.green,border:"1.5px solid #fff"}} />}</div>
                <span style={{fontSize:11,color:C.mid,fontWeight:600}}>{u.name.split(" ")[0]}</span>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  // Events
  const EventsView = () => (
    <div className="fadein">
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:18}}>
        <h2 style={{fontFamily:"'Fredoka',sans-serif",fontSize:26,color:C.text}}>Events & Meetups 📅</h2>
        <button className="pop" onClick={()=>setShowCreateEvent(true)} style={pill("linear-gradient(135deg,#FF6B9D,#8B5CF6)")}>+ Create Event</button>
      </div>
      <div style={{display:"flex",gap:8,marginBottom:18,flexWrap:"wrap"}}>
        {["All","Social","Music","Fashion","Wellness","Education","Fitness"].map((cat,i)=>(
          <button key={cat} className="pop" style={outline(PALETTE[i%PALETTE.length],{padding:"5px 14px",fontSize:12})}>{cat}</button>
        ))}
      </div>
      {events.map(ev=>{
        const org=getU(ev.userId);
        const going=ev.attendees.includes(CU_ID);
        const evDate=new Date(ev.date+"T00:00:00");
        return (
          <div key={ev.id} className="cpop" style={{...card({borderLeft:`4px solid ${ev.color}`}),transition:"all 0.2s"}}>
            <div style={{display:"flex",gap:16}}>
              <div style={{width:68,height:68,borderRadius:16,flexShrink:0,background:`linear-gradient(135deg,${ev.color},${ev.color}99)`,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",boxShadow:`0 4px 16px ${ev.color}44`}}>
                <div style={{fontSize:10,color:"rgba(255,255,255,0.85)",fontWeight:800,textTransform:"uppercase",letterSpacing:0.5}}>{evDate.toLocaleString("default",{month:"short"})}</div>
                <div style={{fontFamily:"'Fredoka',sans-serif",fontSize:26,fontWeight:700,color:"#fff",lineHeight:1}}>{evDate.getDate()}</div>
              </div>
              <div style={{flex:1}}>
                <div style={{display:"flex",alignItems:"flex-start",gap:8,marginBottom:4}}>
                  <div style={{fontFamily:"'Fredoka',sans-serif",fontSize:18,fontWeight:600,color:C.text}}>{ev.title}</div>
                  <span style={{background:`${ev.color}20`,color:ev.color,borderRadius:20,padding:"2px 8px",fontSize:10,fontWeight:800,whiteSpace:"nowrap"}}>{ev.category}</span>
                </div>
                <div style={{fontSize:12,color:ev.color,marginBottom:6,fontWeight:700}}>🕐 {ev.time} · 📍 {ev.location}</div>
                <p style={{fontSize:13,color:"#4A3060",lineHeight:1.45,marginBottom:10}}>{ev.description}</p>
                <div style={{display:"flex",alignItems:"center",gap:10,flexWrap:"wrap"}}>
                  <div style={{display:"flex"}}>{ev.attendees.slice(0,5).map(uid=>{const u=getU(uid);return u?<div key={uid} style={{marginLeft:-6}}><Av user={u} sz={22} ring /></div>:null;})}</div>
                  <span style={{fontSize:12,color:C.muted,fontWeight:600}}>{ev.attendees.length} going</span>
                  <button className="pop" onClick={()=>rsvp(ev.id)} style={{...pill(going?"#22C55E":ev.color,{marginLeft:"auto",fontSize:12})}}>{going?"✓ Going":"RSVP"}</button>
                  {org&&<div onClick={()=>navTo("profile",org.id)} style={{display:"flex",alignItems:"center",gap:5,cursor:"pointer"}}><Av user={org} sz={18} /><span style={{fontSize:11,color:C.muted}}>by {org.name.split(" ")[0]}</span></div>}
                </div>
              </div>
            </div>
          </div>
        );
      })}
      {showCreateEvent&&(
        <Modal title="Create Event 🎉" onClose={()=>setShowCreateEvent(false)}>
          {[["title","Event Title","text"],["date","Date","date"],["time","Time","time"],["location","Location","text"]].map(([f,ph,t])=>(
            <input key={f} type={t} style={{...inp({marginBottom:10})}} placeholder={ph} value={newEvt[f]} onChange={e=>setNewEvt(p=>({...p,[f]:e.target.value}))} />
          ))}
          <textarea style={{...inp({resize:"none",height:70,marginBottom:10})}} placeholder="Description" value={newEvt.description} onChange={e=>setNewEvt(p=>({...p,description:e.target.value}))} />
          <select style={{...inp({marginBottom:16})}} value={newEvt.category} onChange={e=>setNewEvt(p=>({...p,category:e.target.value}))}>
            {["Social","Music","Fashion","Wellness","Education","Fitness","Business","Food"].map(c=><option key={c}>{c}</option>)}
          </select>
          <div style={{display:"flex",gap:10,justifyContent:"flex-end"}}>
            <button className="pop" onClick={()=>setShowCreateEvent(false)} style={outline("#8B5CF6")}>Cancel</button>
            <button className="pop" onClick={createEvt} style={pill("linear-gradient(135deg,#FF6B9D,#8B5CF6)")}>Create Event 🎉</button>
          </div>
        </Modal>
      )}
    </div>
  );

  // Media
  const MediaView = () => (
    <div className="fadein">
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:18}}>
        <h2 style={{fontFamily:"'Fredoka',sans-serif",fontSize:26,color:C.text}}>Media Gallery 🖼️</h2>
        <button className="pop" onClick={()=>toast("📷 Upload coming soon!")} style={pill("linear-gradient(135deg,#43E97B,#06B6D4)")}>📷 Upload</button>
      </div>
      <div style={{columns:3,gap:10}}>
        {MEDIA.map((item,i)=>{
          const auth=getU(item.user); if(!auth) return null;
          return (
            <div key={i} className="cpop" onClick={()=>setExpandedMedia(i)} style={{breakInside:"avoid",marginBottom:10,borderRadius:16,overflow:"hidden",border:`1.5px solid ${item.color}33`,cursor:"pointer",transition:"all 0.2s",background:`linear-gradient(135deg,${item.color}12,${item.color}22)`}}>
              <div style={{height:i%3===0?160:i%3===1?120:180,display:"flex",alignItems:"center",justifyContent:"center",fontSize:54,background:`${item.color}20`}}>{item.emoji}</div>
              <div style={{padding:"8px 12px",background:"#fff"}}>
                <div style={{fontSize:12,fontWeight:700,color:C.text,fontFamily:"'Fredoka',sans-serif"}}>{item.label}</div>
                <div style={{display:"flex",alignItems:"center",gap:6,marginTop:4}}>
                  <Av user={auth} sz={18} onClick={e=>{e.stopPropagation();navTo("profile",auth.id);}} />
                  <span style={{fontSize:11,color:C.muted}}>{auth.name.split(" ")[0]}</span>
                  <span style={{fontSize:11,color:"#EF4444",marginLeft:"auto",fontWeight:700}}>❤️ {item.likes}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
      {expandedMedia!==null&&(()=>{
        const item=MEDIA[expandedMedia];
        const auth=getU(item.user);
        const cmts=mediaCmts[expandedMedia]||[];
        return (
          <Modal title={item.label} onClose={()=>setExpandedMedia(null)} wide>
            <div style={{display:"flex",gap:20}}>
              <div style={{flex:1,height:300,borderRadius:16,background:`linear-gradient(135deg,${item.color}33,${item.color}55)`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:90,border:`1.5px solid ${item.color}44`}}>{item.emoji}</div>
              <div style={{width:240,display:"flex",flexDirection:"column"}}>
                <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:10}}>
                  <Av user={auth} sz={36} ring onClick={()=>{setExpandedMedia(null);navTo("profile",auth.id);}} />
                  <div><div style={{fontFamily:"'Fredoka',sans-serif",fontWeight:600,color:C.text,fontSize:14}}>{auth.name}</div><div style={{fontSize:11,color:C.muted}}>@{auth.username}</div></div>
                </div>
                <p style={{fontSize:13,color:"#4A3060",lineHeight:1.5,marginBottom:10}}>{fmtHash(item.desc)}</p>
                <div style={{fontSize:13,color:"#EF4444",fontWeight:700,marginBottom:12}}>❤️ {item.likes} likes</div>
                <div style={{flex:1,overflow:"auto",marginBottom:10}}>
                  {cmts.map((c,ci)=>{const cmtr=getU(c.userId);return cmtr?(
                    <div key={ci} style={{display:"flex",gap:7,marginBottom:8}}>
                      <Av user={cmtr} sz={24} />
                      <div style={{background:`${C.border}60`,borderRadius:12,padding:"5px 10px",flex:1}}>
                        <span style={{fontFamily:"'Fredoka',sans-serif",fontSize:12,color:cmtr.accent}}>{cmtr.name} </span>
                        <span style={{fontSize:12,color:"#4A3060"}}>{c.text}</span>
                      </div>
                    </div>
                  ):null;})}
                </div>
                <div style={{display:"flex",gap:6}}>
                  <input style={{...inp({borderRadius:20,padding:"7px 12px",fontSize:13,flex:1})}} placeholder="Comment…" value={mediaCmt} onChange={e=>setMediaCmt(e.target.value)}
                    onKeyDown={e=>{if(e.key==="Enter"&&mediaCmt.trim()){setMediaCmts(p=>({...p,[expandedMedia]:[...(p[expandedMedia]||[]),{userId:CU_ID,text:mediaCmt}]}));setMediaCmt("");}}} />
                  <button className="pop" onClick={()=>{if(mediaCmt.trim()){setMediaCmts(p=>({...p,[expandedMedia]:[...(p[expandedMedia]||[]),{userId:CU_ID,text:mediaCmt}]}));setMediaCmt("");}}} style={{...pill("linear-gradient(135deg,#FF6B9D,#8B5CF6)",{borderRadius:"50%",width:36,height:36,padding:0,fontSize:14})}}>➤</button>
                </div>
              </div>
            </div>
          </Modal>
        );
      })()}
    </div>
  );

  // People
  const PeopleView = () => {
    const friends=users.filter(u=>u.id!==CU_ID&&cu.friends.includes(u.id));
    const suggested=users.filter(u=>u.id!==CU_ID&&!cu.friends.includes(u.id));
    return (
      <div className="fadein">
        <h2 style={{fontFamily:"'Fredoka',sans-serif",fontSize:26,color:C.text,marginBottom:18}}>Community 👥</h2>
        <div style={{marginBottom:24}}>
          <h3 style={{fontFamily:"'Fredoka',sans-serif",fontSize:18,color:"#8B5CF6",marginBottom:12}}>My Friends ({friends.length})</h3>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
            {friends.map(u=>(
              <div key={u.id} className="cpop" style={{...card({padding:14}),transition:"all 0.2s"}}>
                <div style={{display:"flex",alignItems:"center",gap:10}}>
                  <div style={{position:"relative"}}><Av user={u} sz={52} ring onClick={()=>navTo("profile",u.id)} />{u.online&&<div className="blink" style={{position:"absolute",bottom:1,right:1,width:13,height:13,borderRadius:"50%",background:C.green,border:"2px solid #fff"}} />}</div>
                  <div style={{flex:1}}>
                    <div onClick={()=>navTo("profile",u.id)} style={{fontFamily:"'Fredoka',sans-serif",fontSize:15,color:C.text,cursor:"pointer"}}>{u.name}</div>
                    <div style={{fontSize:11,color:C.muted}}>@{u.username}</div>
                    <div style={{fontSize:11,color:u.accent,fontWeight:700}}>{u.followers.toLocaleString()} followers</div>
                  </div>
                  <button className="pop" onClick={()=>navTo("profile",u.id)} style={outline(u.accent,{fontSize:11,padding:"5px 10px"})}>View</button>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div>
          <h3 style={{fontFamily:"'Fredoka',sans-serif",fontSize:18,color:"#FF6B9D",marginBottom:12}}>People You Might Know ✨</h3>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
            {suggested.map(u=>(
              <div key={u.id} className="cpop" style={{...card({padding:14}),transition:"all 0.2s"}}>
                <div style={{display:"flex",gap:10,alignItems:"center"}}>
                  <Av user={u} sz={52} ring onClick={()=>navTo("profile",u.id)} />
                  <div style={{flex:1}}>
                    <div onClick={()=>navTo("profile",u.id)} style={{fontFamily:"'Fredoka',sans-serif",fontSize:15,color:C.text,cursor:"pointer"}}>{u.name}</div>
                    <div style={{fontSize:11,color:C.muted}}>@{u.username}</div>
                    <div style={{fontSize:11,color:"#4A3060",marginTop:2}}>{u.bio.slice(0,44)}…</div>
                  </div>
                  <button className="pop" onClick={()=>addFriend(u.id)} style={pill(friendReqs.includes(u.id)?"#22C55E":u.accent,{fontSize:11,padding:"6px 12px",alignSelf:"flex-start"})}>{friendReqs.includes(u.id)?"✓ Sent":"+ Add"}</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  };

  // Settings modal
  const SettingsModal = () => (
    <Modal title="⚙️ Profile Settings" onClose={()=>setShowSettings(false)} wide>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:20}}>
        <div>
          {[["Display Name",cu.name],["Username",cu.username],["Location",cu.location]].map(([l,v])=>(
            <div key={l} style={{marginBottom:12}}>
              <label style={{fontSize:11,fontWeight:800,color:C.muted,textTransform:"uppercase",letterSpacing:0.5,display:"block",marginBottom:5}}>{l}</label>
              <input style={inp()} defaultValue={v} />
            </div>
          ))}
          <label style={{fontSize:11,fontWeight:800,color:C.muted,textTransform:"uppercase",letterSpacing:0.5,display:"block",marginBottom:5}}>Bio</label>
          <textarea style={{...inp({resize:"none",height:72,marginBottom:12})}} value={profileBio} onChange={e=>setProfileBio(e.target.value)} />
          <label style={{fontSize:11,fontWeight:800,color:C.muted,textTransform:"uppercase",letterSpacing:0.5,display:"block",marginBottom:5}}>Profile Music</label>
          <input style={inp({marginBottom:12})} value={profileMusic} onChange={e=>setProfileMusic(e.target.value)} placeholder="Artist – Song Name" />
        </div>
        <div>
          <label style={{fontSize:11,fontWeight:800,color:C.muted,textTransform:"uppercase",letterSpacing:0.5,display:"block",marginBottom:8}}>Profile Background</label>
          <div style={{display:"flex",gap:8,flexWrap:"wrap",marginBottom:14}}>
            {["#FFF0FA","#F0FFF8","#FAF0FF","#FFF5F7","#F0F8FF","#FFFBF0","#F0FAFF","#FFFFF0"].map(col=>(
              <div key={col} onClick={()=>setProfileBg(col)} style={{width:34,height:34,borderRadius:10,background:col,cursor:"pointer",border:`2.5px solid ${profileBg===col?"#8B5CF6":"#E0D4FF"}`,transition:"all 0.15s",boxShadow:profileBg===col?"0 0 0 2px #8B5CF6":"none"}} />
            ))}
          </div>
          <label style={{fontSize:11,fontWeight:800,color:C.muted,textTransform:"uppercase",letterSpacing:0.5,display:"block",marginBottom:8}}>Custom Color</label>
          <div style={{display:"flex",gap:8,marginBottom:14,alignItems:"center"}}>
            <input type="color" style={{...inp({width:50,height:40,padding:2,borderRadius:8})}} value={profileBg} onChange={e=>setProfileBg(e.target.value)} />
            <span style={{fontSize:12,color:C.muted}}>{profileBg}</span>
          </div>
          <label style={{fontSize:11,fontWeight:800,color:C.muted,textTransform:"uppercase",letterSpacing:0.5,display:"block",marginBottom:8}}>Privacy</label>
          <div onClick={()=>setIsPrivate(!isPrivate)} style={{display:"flex",alignItems:"center",gap:10,marginBottom:14,cursor:"pointer"}}>
            <div style={{width:48,height:26,borderRadius:13,background:isPrivate?"linear-gradient(135deg,#FF6B9D,#8B5CF6)":"#E0D4FF",position:"relative",transition:"all 0.2s",boxShadow:isPrivate?"0 0 0 2px #FF6B9D55":"none"}}>
              <div style={{width:20,height:20,borderRadius:"50%",background:"#fff",position:"absolute",top:3,left:isPrivate?25:3,transition:"all 0.2s",boxShadow:"0 2px 6px rgba(0,0,0,0.15)"}} />
            </div>
            <span style={{fontSize:13,color:C.text,fontWeight:700}}>Private Profile {isPrivate?"🔒":"🔓"}</span>
          </div>
          <label style={{fontSize:11,fontWeight:800,color:C.muted,textTransform:"uppercase",letterSpacing:0.5,display:"block",marginBottom:8}}>Top Friends</label>
          <div style={{display:"flex",flexWrap:"wrap",gap:8}}>
            {cu.friends.slice(0,8).map(fid=>{const fr=getU(fid);return fr?(<div key={fid} style={{textAlign:"center"}}><Av user={fr} sz={36} ring /><div style={{fontSize:9,color:C.muted,marginTop:3}}>{fr.name.split(" ")[0]}</div></div>):null;})}
          </div>
        </div>
      </div>
      <div style={{display:"flex",justifyContent:"flex-end",gap:10,marginTop:20}}>
        <button className="pop" onClick={()=>setShowSettings(false)} style={outline("#8B5CF6")}>Cancel</button>
        <button className="pop" onClick={()=>{setShowSettings(false);toast("✅ Profile saved!");}} style={pill("linear-gradient(135deg,#FF6B9D,#8B5CF6)")}>Save Changes ✨</button>
      </div>
    </Modal>
  );

  const Modal = ({title,onClose,children,wide}) => (
    <div onClick={e=>{if(e.target===e.currentTarget)onClose();}} style={{position:"fixed",inset:0,background:"rgba(45,27,105,0.4)",backdropFilter:"blur(6px)",zIndex:500,display:"flex",alignItems:"center",justifyContent:"center",padding:16}}>
      <div className="fadein" style={{background:"#fff",border:`2px solid ${C.border}`,borderRadius:24,padding:28,width:wide?700:460,maxWidth:"96vw",maxHeight:"90vh",overflow:"auto",boxShadow:"0 24px 60px rgba(139,92,246,0.18)"}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:18}}>
          <h3 style={{fontFamily:"'Fredoka',sans-serif",fontSize:22,color:C.text}}>{title}</h3>
          <button onClick={onClose} style={{background:"#F0E4FF",border:"none",color:"#8B5CF6",cursor:"pointer",fontSize:16,borderRadius:"50%",width:30,height:30,display:"flex",alignItems:"center",justifyContent:"center",fontWeight:700}}>×</button>
        </div>
        {children}
      </div>
    </div>
  );

  const renderMain = () => {
    if(view==="home") return <HomeFeed />;
    if(view==="profile") return <ProfileView />;
    if(view==="chat") return <ChatView />;
    if(view==="events") return <EventsView />;
    if(view==="media") return <MediaView />;
    if(view==="people") return <PeopleView />;
    return <HomeFeed />;
  };

  return (
    <div style={{display:"flex",flexDirection:"column",minHeight:"100vh",background:C.bg,fontFamily:"'Nunito',sans-serif",color:C.text}}>
      <Header />
      <div style={{display:"flex",flex:1}}>
        <Sidebar />
        <main style={{flex:1,padding:22,maxWidth:680,margin:"0 auto",width:"100%",minWidth:0}}>{renderMain()}</main>
        {view!=="chat"&&<RightBar />}
      </div>

      {notif&&(
        <div className="toast" style={{position:"fixed",bottom:24,right:24,zIndex:999,background:"linear-gradient(135deg,#FF6B9D,#8B5CF6,#43E97B)",backgroundSize:"200% 200%",animation:"toast 3.5s ease forwards,rain 2s ease infinite",color:"#fff",padding:"13px 22px",borderRadius:20,fontWeight:800,fontSize:14,boxShadow:"0 8px 28px rgba(139,92,246,0.3)",maxWidth:320,pointerEvents:"none",fontFamily:"'Fredoka',sans-serif",letterSpacing:0.3}}>
          {notif}
        </div>
      )}
      {showSettings&&<SettingsModal />}
    </div>
  );
}
