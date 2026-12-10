
var MAX_TILT = 12;

var SITE = {
  name: "Dylan Littlefield",
  email: "Dylanlittlefield05@gmail.com"
};

var ABOUT = {
  title: "Hello",
  image: "mii.png",
  paragraphs: [
    "Dylan Littlefield is a multifaceted creator based in Falmouth and Bournemouth. He is working towards a degree in Game Development: Programming at Falmouth University, where he builds games, tools and interactive experiences.",
    "In his personal practice, Dylan is focused on building things he finds interesting. His work spans a variety of techniques and interests, from film and digital photography to technical art and modelling.",
    
  ]
};

var CATEGORIES = [
  {
    id: "projects",
    label: "Projects",
    intro: "Games, tools and software I’ve built, from solo experiments to larger projects. Each page covers what it is, what I did and how it came together.",

    items: [
      { title: "The Ladder Of Thought", featured: true, images: [], youtube: "",
        rows: [
          { after: 3, images: ["headset.png", "headset2.png", "bothheadsetsdone.png"] },
          { after: 6, images: ["unitest.png", "gametester1.png", "gametester2.png"] },
          { after: 8, images: ["HomeScreen.png", "singleplayerworlds.png"] },
          { after: 9, images: ["notclear.png", "clear.png"] },
          { after: 10, images: ["settings.png", "multiplayer.png"] },
          { after: 11, images: ["plane1.png", "plane2.png", "plane3.png"] },
          { after: 12, images: ["mult1.png", "mult2.png"] }
        ],   
    links: [
          { label: "Project GitHub", url: "https://github.falmouth.ac.uk/DL317090/370-Hero_project" },
          { label: "Project YouTube Video", url: "https://www.youtube.com/@dylboy_11" }
        ],
        text: [
          "The ladder of thought is my main portfolio project and combines programming along with physical hardware, adaptive controllers/input, some digital art, and game design. The ladder of thought is a couple of experiences tied together that use your brainwaves to measure and read how calm or concentrated you are, to change and complete these mini game experiences. This project has been very experimental for me but I've enjoyed combining these mediums to create this experience but has come with a lot of different challenges."
          
          ,"So the idea for this project in thought started in summer around late June into July when all I was doing was working in a supermarket and occasionally surfing when i could, and i was always listening to music but my idea was having something behind your ear or something like that to change the music with thoughts or a certain brain activity to change it or the genre, as farfetched as that idea is it was the bases for when in September we got the assignment for my portfolio I knew I wanted to do something in the same vain. So the idea for this project in thought started in summer around late June into July when all I was doing was working in a supermarket and occasionally surfing when i could, and i was always listening to music but my idea was having something behind your ear or something like that to change the music with thoughts or a certain brain activity to change it or the genre, as farfetched as that idea is it was the bases for when in September we got the assignment for my portfolio I knew I wanted to do something in the same vain. "
          
          ,"I started out looking up how to even interface with the brain and the body and found out about eeg (electroencephalogram or electroencephalography), which records electrical activity in the brain. I learned very quickly that a lot of the technology for this is out of reach with the budget of a student, so I made two options for myself find a cheap alternative or try and copy a board design and make a custom board, I tried for a few days trying to design a custom pcb for this project however I'm both inexperienced with not just the device but also the subject matter of the brain, so i found the cheaper alternative for around 30 pounds on eBay, the star wars force trainer 2 which i come to find out is used quite a bit for projects just like this but to my knowledge not many people have used this alongside unity."
          
          ,"While waiting for the headset to arrive i take apart an old project for an Arduino uno and make two test scenes for proof of concept one scene of a snowy foggy forest that a calm down and worsen, and the other scene being a plane that can drop out of the sky. Along with this, a handshake command where unity can communicate with the Arduino."
          
          , "I find some past projects from people testing this device to find out where i should solder to extract the data from the eeg toy and day it arrives I tell a lecturer and they then give me another start wars eeg toy which was very lucky, cause now I can mess it up or which is eventually do I make it multiplayer! Once I had it hooked up to my pc I started debugging which took a long time as none of the things I found online was working with what I had, so I had to get the raw data transmitting to the Arduino so i was guessing the baud rate and getting the raw packets from the device which I then turn into readable data that shows all the different types of brainwaves plus attention and meditation values the toy already figures out."
          
          , "I then take all of the values even the brainwaves so I could make visualizers, but the main two values are the attention and meditation values, which I use for the different games and as soon as i record the baseline for the different games we can then use that bassline to see if the values drop or rise above that baseline to decide what happens in those mini games. With the frist mini game i got quite a few game testers for feedback. "
          
          , "My goal for this whole project was to have 3 working scenes that a single player could play, that are fully fleshed out, however it now got two fully working singleplayer games and one multiplayer game. Mt stretch goals for this project and I hope to achieve soon are 3d printed shells for the headsets, better connectors for a stronger connection to your head and a third singleplayer scene and some more creative multiplayer scenes. "
          ,"In the project it goes from the title which has a visualizer which changes the height of boxes to show the brain activity and has multiple TV's as menus, first is singleplayer on start and takes you too a screen with multiple choices as there are multi worlds to visit. "
          ,"If you click forest it takes you to this dark forest which is both foggy and snowy and difficult to move around in but the calmer you get the fog goes away and so does the snow and you can move much more freely and faster but be careful as the more, you move the more active your brain will be so you have to stay relatively calm which in this scene is quite easy to do. Just make your way to the green exit point. "
          ,"Next is the settings page where you can see all the activity from the brain and check if it is connected properly and the signal clarity. Then there is also the multiplayer menu where its checking if the two headsets are connected or not and if they are good quality connections plus the attention and meditation values. "
          ,"The other singleplayer mode is the plane one where if you lose your concentration you start to fall out of the sky but when you regain it you go back up. "
          ,"The multiplayer game is where you both concentrate as much as possible and whoever's concentration dips the most their side will dip and they will fall of the seesaw."
        ] },
      { title: "Project 1", images: [], youtube: "",
        text: ["Not listed"] },
      { title: "Project 2", images: [], youtube: "",
        text: ["Not listed"] }
    ]
  },
  {
    id: "technical-art",
    label: "Technical Art",
    intro: "Not listed",
    items: [
      { title: "Game Art", featured: true, images: [], youtube: "",
        text: ["Models, textures and assets made for use inside a game engine, with performance and style in mind."] },
      { title: "Programmed Art", images: [], youtube: "",
        text: ["Not listed"] },
      { title: "Environment Art", images: [], youtube: "",
        text: ["SNot listed"] }
    ]
  },
  {
    id: "photography",
    label: "Photography",
    intro: "Photography on both film and digital",
    items: [
      { title: "Film Photography", featured: true, gallery: "slides", tag: "A", images: ["filmphoto1.JPG", "filmphoto2.JPG" ,"filmphoto3 (1).JPG", "filmphoto3 (2).JPG", "filmphoto3 (3).JPG", "filmphoto3 (4).JPG", "filmphoto3 (5).JPG", "filmphoto3 (6).JPG", "filmphoto3 (7).JPG", "filmphoto3 (8).JPG", "filmphoto4 (1).JPG", "filmphoto4 (2).JPG", "newfilm (1).JPG", "newfilm (2).JPG", "newfilm (3).JPG", "newfilm (4).JPG", "newfilm (5).JPG", "newfilm (7).JPG", "filmphoto4 (3).JPG", "filmphoto4 (4).JPG", "filmphoto4 (5).JPG", "filmphoto4 (6).JPG", "filmphoto4 (7).jpg", "filmphoto4 (8).JPG", "filmphoto4 (9).JPG", "filmphoto4 (10).jpg", "filmphoto4 (11).JPG", "filmphoto4 (12).JPG", "filmphoto4 (13).JPG", "filmphoto4 (14).jpg", "filmphoto4 (15).JPG", "filmphoto4 (16).JPG", "photo1.JPG", "filmphoto (5).JPG", "filmphoto (6).jpg", "filmphoto (8).JPG", "filmphoto (9).jpg", "filmphoto (17).jpg", "filmphoto (18).JPG", "filmphoto (19).JPG", "filmphoto (20).jpg", "filmphoto (21).jpg", "filmphoto (22).JPG", "filmphoto (23).jpg", "filmphoto (24).JPG", "filmphoto (25).JPG", "filmphoto (26).jpg", "filmphoto (27).jpg", "filmphoto (28).jpg", "filmphoto (29).jpg", "filmphoto (30).JPG", "filmphoto (31).jpg", "filmphoto (32).jpg", "filmphoto (33).jpg", "filmphoto (34).jpg", "filmphoto (35).jpg", "filmphoto (36).JPG", "filmphoto (37).JPG", "filmphoto (38).JPG", "filmphoto (39).JPG", "filmphoto (40).JPG", "filmphoto (41).JPG", "filmphoto (42).jpg", "filmphoto (43).JPG", "filmphoto (44).JPG", "filmphoto (45).JPG", "filmphoto (46).jpg", "filmphoto (48).JPG", "filmphoto (49).JPG", "filmphoto (58).JPG", "filmphoto (59).JPG", "filmphoto (61).JPG", "filmphoto (63).JPG", "filmphoto (65).JPG"], youtube: "",
        text: ["A collection shot on analogue film"] },
      { title: "Digital Photography", featured: true, gallery: "slides", tag: "B", images: ["digi (2).JPEG","digi (1).JPEG",  "digi (2.1).JPG", "digi (3).JPEG", "digi (4).JPEG", "digi (5).JPEG", "digi (5).JPG", "digi (6).JPG", "digi (10).JPG", "digi (11).JPG", "digi (12).JPG", "digi (13).JPG", "digi (15).jpg", "P1010071.JPG", "P1010072.JPG", "P1010073.JPG"], youtube: "",
        text: ["Digital work"] }
    ]
  },
  {
    id: "modeling",
    label: "Modeling",
    intro: "Modelling work across commercial and editorial shoots.",
    items: [
      { title: "Commercial Portfolio", images: [], youtube: "",
        text: ["Not listed"] },
      { title: "Editorial Portfolio", images: [], youtube: "",
        text: ["Not listed"] }
    ]
  }
];

var SKETCHBOOK = {
  intro: "Drawings, studies and notes.",
  images: []
};



function slug(s){return s.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function src(f){return esc(f.indexOf("/")>-1?f:"images/"+f)}
function paras(t){return (Array.isArray(t)?t:[t]).filter(Boolean).map(function(x){return "<p>"+esc(x)+"</p>"}).join("")}
function imgSrc(x){return typeof x==="string"?x:x.src}
function ph(t){return '<div class="photo">'+esc(t)+"</div>"}

CATEGORIES.forEach(function(c){c.items.forEach(function(it){it.id=c.id+"-"+slug(it.title)})});
function allItems(){var r=[];CATEGORIES.forEach(function(c){r=r.concat(c.items)});return r}

var open={};
function nav(cur){
  var h='<a href="#about" class="'+(cur==="about"?"on":"")+'">About</a><a href="#home" class="'+(cur==="home"?"on":"")+'">Home</a>';
  CATEGORIES.forEach(function(c){
    var active=cur===c.id||c.items.some(function(i){return cur===i.id});
    var isOpen=open[c.id]||active;
    h+='<div class="grp'+(isOpen?" open":"")+'"><button data-g="'+c.id+'" aria-expanded="'+!!isOpen+'">'+esc(c.label)+'<i class="chev"></i></button><div class="sub">';
    h+='<a href="#'+c.id+'" class="'+(cur===c.id?"on":"")+'">Overview</a>';
    c.items.forEach(function(i){h+='<a href="#'+i.id+'" class="'+(cur===i.id?"on":"")+'">'+esc(i.title)+"</a>"});
    h+="</div></div>";
  });
  h+='<a href="#sketchbook" class="'+(cur==="sketchbook"?"on":"")+'">Sketchbook</a>';
  document.getElementById("nav").innerHTML=h;
}

var galleryItems=[];
function setGallery(it){
  var list=it.images&&it.images.length?it.images:[0,1,2,3,4,5].map(function(){return ""});
  galleryItems=list.map(function(x){var f=imgSrc(x||"");return f?{src:f}:{}});
}
function tiles(it){
  setGallery(it);
  return '<div class="grid imggrid">'+galleryItems.map(function(x,n){
    var photo=x.src?'<img src="'+src(x.src)+'" alt="'+esc(it.title)+' '+(n+1)+'" loading="lazy">':"";
    return '<figure class="tile" tabindex="0" role="button" data-i="'+n+'" aria-label="Open photo '+(n+1)+'">'+photo+"</figure>";
  }).join("")+"</div>";
}
function slides(it){
  setGallery(it);
  return '<div class="projector"><div class="slides">'+galleryItems.map(function(x,n){
    var photo=x.src?'<img src="'+src(x.src)+'" alt="Photo '+(n+1)+'" loading="lazy">':'<div class="ph-photo"></div>';
    return '<figure class="slide" tabindex="0" role="button" data-i="'+n+'" aria-label="Open photo '+(n+1)+'"><div class="mount"><div class="frame">'+photo+'</div><span class="num">#'+(n+1)+'</span><i class="sheen"></i></div></figure>';
  }).join("")+"</div></div>";
}
function initSlides(){
  var calm=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.querySelectorAll(".slide,.tile").forEach(function(s){
    var m=s.querySelector(".mount"),i=+s.getAttribute("data-i");
    s.addEventListener("click",function(){lbOpen(i)});
    s.addEventListener("keydown",function(e){if(e.key==="Enter"||e.key===" "){e.preventDefault();lbOpen(i)}});
    if(calm||!m)return;
    function move(e){
      var r=m.getBoundingClientRect();
      var x=Math.max(0,Math.min(1,(e.clientX-r.left)/r.width));
      var y=Math.max(0,Math.min(1,(e.clientY-r.top)/r.height));
      m.style.setProperty("--ry",((x-.5)*2*MAX_TILT).toFixed(2)+"deg");
      m.style.setProperty("--rx",((.5-y)*2*MAX_TILT).toFixed(2)+"deg");
      m.style.setProperty("--mx",(x*100).toFixed(1)+"%");
      m.classList.add("live");
    }
    function reset(){m.classList.remove("live");m.style.setProperty("--rx","0deg");m.style.setProperty("--ry","0deg")}
    s.addEventListener("pointermove",move);
    s.addEventListener("pointerdown",move);
    s.addEventListener("pointerleave",reset);
    s.addEventListener("pointercancel",reset);
  });
}


var lb=document.createElement("div");
lb.className="lb";lb.hidden=true;
lb.setAttribute("role","dialog");lb.setAttribute("aria-modal","true");lb.setAttribute("aria-label","Photo viewer");
lb.innerHTML='<button class="lb-btn lb-x" aria-label="Close">\u00d7</button><button class="lb-btn lb-prev" aria-label="Previous photo">\u2039</button><div class="lb-stage"><div class="lb-mount"><div class="lb-photo"></div><span class="num"></span></div></div><button class="lb-btn lb-next" aria-label="Next photo">\u203a</button>';
document.body.appendChild(lb);
var lbIndex=0,lbReturn=null,lbX=null;
function lbShow(i){
  var n=galleryItems.length;lbIndex=(i+n)%n;
  var x=galleryItems[lbIndex];
  lb.querySelector(".lb-photo").innerHTML=x.src?'<img src="'+src(x.src)+'" alt="Photo '+(lbIndex+1)+'">':'<div class="ph-photo"></div>';
  lb.querySelector(".num").textContent="#"+(lbIndex+1);
  var many=n>1;
  lb.querySelector(".lb-prev").style.display=many?"":"none";
  lb.querySelector(".lb-next").style.display=many?"":"none";
}
function lbOpen(i){
  lbReturn=document.activeElement;
  lb.hidden=false;document.body.classList.add("noscroll");
  lbShow(i);lb.querySelector(".lb-x").focus();
}
function lbClose(restore){
  if(lb.hidden)return;
  lb.hidden=true;document.body.classList.remove("noscroll");
  if(restore!==false&&lbReturn&&lbReturn.focus)lbReturn.focus();
}
lb.querySelector(".lb-x").addEventListener("click",function(){lbClose()});
lb.querySelector(".lb-prev").addEventListener("click",function(){lbShow(lbIndex-1)});
lb.querySelector(".lb-next").addEventListener("click",function(){lbShow(lbIndex+1)});
lb.addEventListener("click",function(e){if(e.target===lb||e.target.classList.contains("lb-stage"))lbClose()});
lb.addEventListener("pointerdown",function(e){lbX=e.clientX});
lb.addEventListener("pointerup",function(e){
  if(lbX!==null&&e.pointerType==="touch"&&Math.abs(e.clientX-lbX)>50)lbShow(lbIndex+(e.clientX<lbX?1:-1));
  lbX=null;
});
document.addEventListener("keydown",function(e){
  if(lb.hidden)return;
  if(e.key==="Escape")lbClose();
  else if(e.key==="ArrowRight")lbShow(lbIndex+1);
  else if(e.key==="ArrowLeft")lbShow(lbIndex-1);
  else if(e.key==="Tab"){
    var f=[].filter.call(lb.querySelectorAll("button"),function(b){return b.style.display!=="none"});
    var first=f[0],last=f[f.length-1];
    if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}
    else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}
  }
});

function firstImg(it){
  if(it.thumb)return it.thumb;
  if(it.images&&it.images.length)return imgSrc(it.images[0]);
  var r=(it.rows||[]).filter(function(x){return x.images&&x.images.length})[0];
  return r?imgSrc(r.images[0]):"";
}
function body(it){
  var text=[].concat(it.text||[]).filter(Boolean);
  var rows=(it.rows||[]).map(function(r,i){
    var p=r.after==null?text.length:r.after;
    return {r:r,pos:Math.min(Math.max(p,0),text.length),i:i};
  }).sort(function(a,b){return a.pos-b.pos||a.i-b.i});
  var k=0,html="";galleryItems=[];
  function put(pos){
    rows.forEach(function(x){
      if(x.pos!==pos)return;
      html+='<div class="imgrow">';
      (x.r.images||[]).forEach(function(f){
        galleryItems.push({src:imgSrc(f)});
        html+='<figure class="tile" tabindex="0" role="button" data-i="'+k+'" aria-label="Open photo '+(k+1)+'"><img src="'+src(imgSrc(f))+'" alt="'+esc(it.title)+" "+(k+1)+'" loading="lazy"></figure>';
        k++;
      });
      html+="</div>";
    });
  }
  put(0);
  text.forEach(function(t,n){html+="<p>"+esc(t)+"</p>";put(n+1)});
  return html;
}
function grid(list){
  return '<div class="grid">'+list.map(function(it){
    var fi=firstImg(it),t=fi?'<img src="'+src(fi)+'" alt="">':"Image";
    return '<a class="card" href="#'+it.id+'"><div class="thumb">'+t+"</div><span>"+esc(it.title)+"</span></a>";
  }).join("")+"</div>";
}

function page(id){
  if(id==="about"){
    var img=ABOUT.image?'<img class="pic small" src="'+src(ABOUT.image)+'" alt="'+esc(SITE.name)+'">':ph("Your photo here");
    return '<div class="col"><h1>'+esc(ABOUT.title)+"</h1>"+paras(ABOUT.paragraphs)+img+"</div>";
  }
  if(id==="home"){
    var all=allItems(),f=all.filter(function(i){return i.featured});
    return "<h1>Selected work</h1>"+grid(f.length?f:all);
  }
  if(id==="sketchbook"){
    var sk=SKETCHBOOK.images.length
      ?SKETCHBOOK.images.map(function(f){return '<div class="card"><div class="thumb"><img src="'+src(f)+'" alt="Sketch"></div></div>'})
      :[1,2,3,4,5,6].map(function(n){return '<div class="card"><div class="thumb">Sketch '+n+"</div></div>"});
    return "<h1>Sketchbook</h1>"+paras(SKETCHBOOK.intro)+'<div class="grid">'+sk.join("")+"</div>";
  }
  for(var i=0;i<CATEGORIES.length;i++){
    var c=CATEGORIES[i];
    if(id===c.id)return "<h1>"+esc(c.label)+"</h1>"+paras(c.intro)+grid(c.items);
    for(var j=0;j<c.items.length;j++){
      var it=c.items[j];
      if(id===it.id){
        if(it.layout==="grid")return "<h1>"+esc(it.title)+"</h1>"+paras(it.text)+tiles(it);
        if(it.gallery==="slides")return "<h1>"+esc(it.title)+"</h1>"+paras(it.text)+slides(it);
        var h='<div class="col"><h1>'+esc(it.title)+"</h1>"+body(it);
        if(it.youtube)h+='<div class="video"><iframe src="https://www.youtube.com/embed/'+esc(it.youtube)+'" title="'+esc(it.title)+'" allowfullscreen loading="lazy"></iframe></div>';
        if(it.images&&it.images.length)h+=it.images.map(function(f){return '<img class="pic" src="'+src(imgSrc(f))+'" alt="'+esc(it.title)+'">'}).join("");
        else if(!it.youtube&&!(it.rows&&it.rows.length))h+=ph("Add images to this project");
        if(it.links&&it.links.length)h+='<div class="links">'+it.links.map(function(l){return '<a href="'+esc(l.url)+'" target="_blank" rel="noopener">'+esc(l.label)+"</a>"}).join("")+"</div>";
        return h+"</div>";
      }
    }
  }
  return null;
}

function render(){
  lbClose(false);
  var id=(location.hash||"#about").slice(1);
  var html=page(id);
  if(html===null){id="about";html=page(id)}
  document.getElementById("main").innerHTML=html+"<footer>"+esc(SITE.email)+"</footer>";
  nav(id);
  initSlides();
  document.getElementById("side").classList.remove("show");
  document.getElementById("menu").setAttribute("aria-expanded","false");
  window.scrollTo(0,0);
}
document.getElementById("nav").addEventListener("click",function(e){
  var b=e.target.closest("button[data-g]");
  if(b){var g=b.getAttribute("data-g");open[g]=!b.parentNode.classList.contains("open");b.parentNode.classList.toggle("open",open[g]);b.setAttribute("aria-expanded",open[g])}
});
document.getElementById("menu").addEventListener("click",function(){
  var s=document.getElementById("side"),o=s.classList.toggle("show");this.setAttribute("aria-expanded",o);
});
window.addEventListener("hashchange",render);
render();
