const source = `// Ottawa, Canada
export const developer = {
  name: "Osama Msarweh",
  role: "Full-Stack Developer",
};

// Experience
const experience = [
  {
    company: "AZ Auto",
    year: "2026",
    role: "Digital Marketing & Media Coordinator",
    work: "Maintained online vehicle listings, pricing and photos.",
  },
  {
    company: "Canada Micro Services Inc.",
    year: "2024–2025",
    role: "Full-Stack Web Developer",
    work: "Developed web features with Angular and ASP.NET Core, tested REST APIs and fixed bugs.",
  },
];

// Skills
const skills = {
  frontend: [
    "React", "TypeScript", "JavaScript",
    "Angular", "HTML", "CSS",
  ],
  backend: [
    "Node.js", "Express", "C#",
    "ASP.NET Core", "EF Core", "SQL Server", "SQLite",
  ],
  tools: ["Git", "Postman", "Jira"],
};

// Clients · NovaReach
const novaReach = {
  markets: ["Canada", "Jordan"],
  services: ["Web development", "Marketing", "AI automation"],
};

const clients = [
  {
    name: "Alliston Paint & Flooring",
    scope: "Shop for Benjamin Moore paint and flooring, pay online and pick up in store.",
    designed: "Homepage, data model and customer workflows.",
    plan: "Move from Shopify to Angular, ASP.NET Core and SQL Server to avoid Shopify subscription fees.",
  },
  {
    name: "Sanad Renovation",
    scope: "Website for a renovation company in the Greater Toronto Area.",
    hostingPlan: "Cloudflare Pages with no monthly subscription.",
  },
];

// Projects
const projects = [
  {
    name: "Client Platform",
    type: "Independent React demo",
    stack: ["React", "TypeScript", "Tailwind CSS", "Express", "SQLite"],
    planned: ["Sign-in", "Business owner dashboard"],
  },
  {
    name: "Business Management System",
    built: "Customer CRUD endpoints with ASP.NET Core and EF Core.",
  },
];

// Learning
const learning = [
  {
    name: "Book CRUD",
    stack: ["Angular", "ASP.NET Core", "EF Core"],
    completed: "Configured AppDbContext and database migrations.",
    next: "Connect BookController to AppDbContext.",
  },
  {
    name: "Mini Auction Lab",
    focus: "Local PHP and MySQL lab for studying authentication and SQL injection prevention.",
  },
  {
    name: "Arabic developer guides",
    topics: ["Angular components", "EF Core fundamentals"],
    format: "PDF",
  },
];

// Ideas
const experiments = [
  {
    name: "LumaShot",
    type: "Canadian Shopify store",
    product: "Mini projector",
    nextTest: "Dog paw cleaner",
  },
  {
    name: "AI Impostor",
    stage: "Game concept",
    pitch: "Friends play alongside AI players and try to identify the impostor.",
  },
];

// Education
const education = [
  "Interactive Media Design, Algonquin College",
  "Software Engineering, Jordan",
];

export { experience, skills, novaReach, clients, projects, learning, experiments, education };`;
const $=id=>document.getElementById(id), hero=$('hero'),editor=$('editor'),code=$('code');
const limit=x=>Math.min(1,Math.max(0,x)), reduced=matchMedia('(prefers-reduced-motion: reduce)');
let previous=-1;
const person=$('person'),desk=$('desk'),room=$('room'),machine=$('machine'),hinge=$('hinge'),contact=$('contact');
const ease=(t,a,b)=>{let x=limit((t-a)/(b-a));return x*x*(3-2*x)};
const mix=(x,y,p)=>x+(y-x)*p;
const move=(x,y,s=1)=>'translate3d('+x+'px,'+y+'px,0) scale('+s+')';
const rows=['esc Ⅰ Ⅱ Ⅲ ◀ ▶ ⏸ ♫ − + ◇ ◌ ⏻','~ 1 2 3 4 5 6 7 8 9 0 - = delete','tab Q W E R T Y U I O P [ ]','caps A S D F G H J K L ; ↵','shift Z X C V B N M , . / shift','fn ⌃ ⌥ ⌘ space ⌘ ⌥ ◀ ▲ ▶'];
for(let row of rows){
 const r=document.createElement('div');r.className='keyrow';
 for(let key of row.split(' ')){
  const el=document.createElement('span');el.textContent=key==='space'?'':key;
  el.style.flex=key==='space'?6:key.length>1?1.6:1;r.append(el);
 }
 $('keys').append(r);
}
machine.setAttribute('aria-hidden','true');
desk.style.cssText='width:768px;height:512px';
function typeCode(end){
 if(end===previous)return;
 previous=end;
 code.innerHTML=source.slice(0,end).split('\n').map((line,n)=>{
 const html=line.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/\/\/.*|"[^"]*"?|\b(?:export|const)\b|\w+(?=:)/g,w=>{
 let tag=w.startsWith('/')?'small':w.startsWith('"')?'u':/^(export|const)$/.test(w)?'i':'em';
 return '<'+tag+'>'+w+'</'+tag+'>';
 });
 return '<div data-n="'+(n+1)+'">'+html+'</div>';
 }).join('');
 code.scrollTop=code.scrollHeight;
}
const navItems=[...document.querySelectorAll('aside a')];
const sectionEnds=['// Experience','// Skills','// Clients','// Projects','// Learning','// Ideas','// Education'].map(x=>source.indexOf(x));
const start=2.9, duration=5.65, finish=8.7;
const stretch=2.15;
const extra=duration*(stretch-1);
$('intro').style.height=(1190+extra*100)+'svh';
function timeline(y){
 if(y<=start)return y;
 return y<=start+duration*stretch?start+(y-start)/stretch:y-extra;
}
function screenAt(x,y,sw,sh,w,h,angle=''){
 const s=Math.min(1,Math.max(sw/w,sh/h));
 const cw=Math.min(sw,w),ch=Math.min(h,sh);
 const left=sw>=w?Math.max(x-sw/2,Math.min(0,x+sw/2-w)):x-cw/2,top=sh>=h?Math.max(y-sh/2,Math.min(0,y+sh/2-h)):y-ch/2;
 editor.style.transform=angle+move(left,top,s);
 editor.style.clipPath='inset(0 '+Math.max(0,w-cw/s)+'px '+Math.max(0,h-ch/s)+'px 0)';
}
let shown=0,frame=0;
function target(){return scrollY/$('stage').offsetHeight}
function schedule(){if(!frame)frame=requestAnimationFrame(tick)}
function tick(){
 frame=0;
 let delta=target()-shown;
 if(reduced.matches||Math.abs(delta)<.001)shown=target();
 else{shown+=Math.sign(delta)*Math.min(Math.abs(delta)*.21,.065+Math.abs(delta)*.018);schedule()}
 render();
}
function render(){
 const h=$('stage').offsetHeight,w=$('stage').offsetWidth,t=timeline(shown), mobile=w<=h;
 const intro=ease(t,0,.48),sweep=ease(t,.04,1.28),rear=ease(t,.66,1.38);
 hero.style.opacity=1-intro;hero.inert=t>.4;
 hero.style.transform=move(-intro*w*.075,0);
 person.style.opacity=1-rear;
 document.getElementById("orbits").style.opacity=1-intro;
 const pass=ease(t,.52,1.46);
 person.style.transform='translateX(-50%) '+move(-w*((mobile?.05:.26)*ease(t,0,.69)+pass*.60),h*(mobile?.27:.08)*sweep,1+1.22*sweep);
 person.style.filter='brightness('+(1-.81*ease(t,.25,1.12))+')';
 const end=Math.round((sectionEnds[0]-2)+(source.length-sectionEnds[0]+2)*limit((t-start)/duration));
 if(end!==previous){
  let i=sectionEnds.findIndex(n=>end<n);
  navItems.forEach((link,j)=>link.classList.toggle('active',j===(i<0?sectionEnds.length:i)));
  typeCode(end);
 }
 editor.inert=t<1.15||t>9.35;
 
 let reveal=ease(t,10.04,10.84);
 contact.style.opacity=reveal;contact.inert=reveal<.15;
 contact.style.transform=move(0,(1-reveal)*32);
 room.style.opacity=t>=start?0:rear;
 machine.style.opacity=t>finish?1:0;
 if(t<=finish){
  const pull=ease(t,.68,1.6),zoom=ease(t,1.43,start);
  const wide=Math.min(w/(mobile?705:750),h/538);
  const scale=wide*Math.pow(Math.max(w/352,h/218)/wide,1-pull)*Math.pow(Math.max(w/374,h/216)/wide,zoom);
  const x=w/2+mix(w*.62,83*wide,pull)*(1-ease(t,1.48,2.35)),y=h/2+mix(.12*h,-35*wide,pull)*(1-ease(t,1.48,2.35));
  const yaw=1-ease(t,.74,1.83);
  const rotation=move(w/2,h/2)+' perspective('+w*2+'px) rotateY('+(yaw*36)+'deg) rotateZ('+(-yaw*3)+'deg) '+move(-w/2,-h/2);
  desk.style.transform=rotation+move(x-467*scale,y-215*scale,scale);
  editor.style.opacity=rear*ease(t,.92,1.23);
  screenAt(x,y,378*scale,221*scale,w,h,yaw?rotation:'');
 }else{
  const pull=ease(t,finish,9.55),fold=ease(t,9.44,10.44),settle=ease(t,9.92,10.76);
  const open=Math.min(w/1410,h/1260),final=Math.min(w/1420,h/1850);
  const scale=open*Math.pow(Math.max(w/953,h/580)/open,1-pull)*Math.pow(final/open,settle);
  const y=h/2+mix(mix(315,175,pull)*scale,h*.14,settle);
  const base=70-9*settle,angle=fold*(180-base);
  hinge.style.transform=move(w/2,y,scale)+' perspective(3200px) translateX(-500px)';
  $('deck').style.transform='rotateX('+base+'deg)';
  $('lid').style.transform='rotateX('+(-angle)+'deg)';
  editor.style.opacity=1-ease(t,9.44,9.88);
  const ratio=Math.max(958/w,586/h);
  const s=Math.min(1/scale,ratio),cw=Math.min(958,w*s),ch=Math.min(586,h*s);
  const top=Math.min(0,586-h*s);
  editor.style.transform=move(w/2,y,scale)+' perspective(3200px) rotateX('+(-angle)+'deg) '+move(-cw/2,-315-ch/2+top,s);
  editor.style.clipPath='inset('+(-top/s)+'px '+Math.max(0,w-cw/s)+'px 0 0)';
 }
 if(reduced.matches){
  person.style.transform='translateX(-50%)';room.style.opacity=machine.style.opacity=0;
  editor.style.transform='none';editor.style.clipPath='none';
  editor.style.opacity=t>.6&&t<9.7?1:0;editor.inert=t<=.6||t>=9.7;
  contact.style.opacity=t>=9.7?1:0;contact.inert=t<9.7;
 }
}
function jump(hash,smooth){
 const at=Object.fromEntries(navItems.slice(0,-1).map((a,i)=>[a.hash,sectionEnds[i]?sectionEnds[i]-2:source.length]));
 at['#experience']=sectionEnds[1]-2;
 at['#clients']=source.indexOf('    name: "Sanad')-5;
 at['#projects']=source.indexOf('    name: "Business Management')-5;
 at['#learning']=source.indexOf('    name: "Mini Auction')-5;
 const pos=hash==='#contact'?11+extra:at[hash]?start+duration*stretch*(at[hash]-sectionEnds[0]+2)/(source.length-sectionEnds[0]+2):0;
 scrollTo({top:pos*$('stage').offsetHeight,behavior:smooth&&!reduced.matches?'smooth':'instant'});
}
function go(hash){history.pushState(null,'',hash);jump(hash,true)}
document.querySelectorAll('a[href^="#"]').forEach(a=>a.onclick=e=>{e.preventDefault();go(a.hash)});
$('jump').onchange=e=>{if(e.target.value)go('#'+e.target.value.toLowerCase());e.target.selectedIndex=0};
addEventListener('popstate',()=>jump(location.hash,false));
addEventListener('scroll',schedule,{passive:true});
addEventListener('resize',()=>{previous=-1;render()});
document.fonts.ready.then(()=>{previous=-1;render()});
if(location.hash)jump(location.hash,false);shown=target();render();
