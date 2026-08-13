
dragElement(document.getElementById("welcomescreen"));
dragElement(document.querySelector("#SpaceFacts"));


function dragElement(element) {
  
  var initialX = 0;
  var initialY = 0;
  var currentX = 0;
  var currentY = 0;

  
  if (document.getElementById(element.id + "header")) {
    
    document.getElementById(element.id + "header").onmousedown = startDragging;
  } else {
    
    element.onmousedown = startDragging;
  }

  
  function startDragging(e) {
    e = e || window.event;
    e.preventDefault();
    
    initialX = e.clientX;
    initialY = e.clientY;
    
    document.onmouseup = stopDragging;
    document.onmousemove = dragElement;
  }


  function dragElement(e) {
    e = e || window.event;
    e.preventDefault();
    
    currentX = initialX - e.clientX;
    currentY = initialY - e.clientY;
    initialX = e.clientX;
    initialY = e.clientY;
    
    element.style.top = (element.offsetTop - currentY) + "px";
    element.style.left = (element.offsetLeft - currentX) + "px";
  }

  
  function stopDragging() {
    document.onmouseup = null;
    document.onmousemove = null;
  }
}
var topbar = document.querySelector("#top");
var welcome = document.querySelector("#welcomescreen");

function close_window(element){
  element.style.display = "none";
}
function open_window(element){
  element.style.display = "flex";
  largestindex++;
  element.style.zIndex = largestindex;
  topbar.style.zIndex = largestindex+1;
}

var welcomeclose = document.querySelector("#welcomeclose");
var welcomeopen = document.querySelector("#welcomeopen");
var apps = document.querySelector("#apps");
var appsm = document.querySelector("#apps_mus");

welcomeclose.addEventListener("click", function(){
  close_window(welcomescreen);
});

welcome_open.addEventListener("click", function(){
  open_window(welcomescreen);
});
apps.addEventListener("mouseenter", function(){
  selectIcon(apps)
});
apps.addEventListener("mouseleave", function(){
  deselectIcon(apps)
});
apps.addEventListener("dblclick", function(){
  IconTap(apps, factsscreen)
});
appsm.addEventListener("mouseenter", function(){
  selectIcon(appsm)
});
appsm.addEventListener("mouseleave", function(){
  deselectIcon(appsm)
});
appsm.addEventListener("dblclick", function(){
  IconTap(appsm, musicscreen)
});


var factsscreen = document.querySelector("#SpaceFacts");
var factsclose = document.querySelector("#factsclose");

var musicscreen = document.querySelector("#Musicplayer");
var musicclose = document.querySelector("#musicclose");

factsclose.addEventListener("click", function(){
  close_window(factsscreen);
});

musicclose.addEventListener("click", function(){
  close_window(musicscreen);
});


var selected_app = undefined;

function selectIcon(element){
  console.log("selected")
  element.classList.add("selected");
  selected_app = element
}

function deselectIcon(element){
  console.log("nope")
  element.classList.remove("selected");
  selected_app = undefined
}

function IconTap(element, windowtype){
  if(element.classList.contains("selected")){
    console.log("yes")
    deselectIcon(element);
    open_window(windowtype);
  } else {
    console.log("no")
    selectIcon(element);
  }
}

var largestindex = 1;

function addWinTap(element){
  element.addEventListener("mousedown", () =>
  WinTap(element))
}

function WinTap(element){
  largestindex ++;
  element.style.zIndex = largestindex;
  topbar.style.zIndex = largestindex+1;
}

function WinInit(elementname){
  var screen = document.querySelector("#"+ elementname);
  addWinTap(screen);
  dragElement(screen)
}
WinInit("SpaceFacts")
WinInit("welcomescreen")
WinInit("Musicplayer")

var content = [
  {
    title:"Welcome!",
    content: `
      <p>Welcome to SpaceFacts! Here you can find a couple collections of, you guessed it, facts about space! I hope you enjoy your time here!</p>
      <ins>How about clicking on one of those elements in that bar just above here?</ins>
      <p>-Rosie</p>
    `
  },
  {
    title:"Our Solar System",
    content:`
      <p style="font-size:30px">Our solar system is made up of eight (8) officially recognized planets and five (5) dwarf planets.<\p>

      <p>Out of our eight planets, there are two types. Inner and Outer planets, which refers to their position relative to the Sun.<\p>
      <p>In order, the Inner planets are:<\p>
      <p>Mercury,<\p>
      <p>Venus,<\p>
      <p>Earth (us!),<\p>
      <p>and Mars.<\p>

      <p>As for our Outer planets, we have:<\p>
      <p>Jupiter,<\p>
      <p>Saturn,<\p>
      <p>Uranus,<\p>
      <p>and Neptune.<\p>

      <p>Finally, our dwarf planets. They are as follows:<\p>
      <p>Ceres,<\p>
      <p>Pluto,<\p>
      <p>Haumea,<\p>
      <p>Makemake,<\p>
      <p>and Eris.<\p>

      <p style="font-size:30px">Fun Facts!</p>

      <p><i>1. Mercury is named after a Roman messanger god, due to how fast it orbits the Sun.<\p>
      <p>2. Venus's days are longer than its years. While it takes 243 Earth days for it to complete a rotation (and therefore a day), it only takes 225 Earth days to orbit the sun! <\p>
      <p>3. The reason Earth is referred to as the Blue Planet is because about 71% of its surface is covered in water!<\p>
      <p>4. Mars has an atmosphere mostly composed of carbon dioxide (CO2).<\p>
      <p>5. Jupiter has 79 moons! <\p>
      <p>6. A day on Saturn lasts about 10 hours and 33 minutes, making it less than half the length of our days.<\p>
      <p>7. Uranus has a system of very faint rings, mostly made up of dust and small rocks.<\p>
      <p>8. Neptune gets its lovely blue color from the methane in its atmosphere.<\p>
      <p>9. In 2006, Pluto was reclassified as a dwarf planet due to its size and other characteristics. <\p><\i>
    `
  },
  {
    title:"Our Sun",
    content:`
    <p style="font-size:30px">Please Enjoy Some Fun Sun Facts!<\p>
    <p>1. The Sun is 4.5 billion years old!<\p>
    <p>2. It's classified as a dwarf star.<\p>
    <p>3. The Sun has an enormous diameter of 865,000 miles!<\p>
    <p>4. It would take over 1 million Earths to fill the Sun.<\p>
    <p>5. The Sun is 93 million miles from Earth.<\p>
    `
  }
]
contentmus = [
  {
    title:"Welcome <3",
    content:`
    <p>Welcome to Music! Here you can find a selection of my favorite songs. Poke around and see if you find something you like! Or don't, I'm not your mom. :)<\p>
    `
  },
  {
    title:"74-Itoki Hana",
    content:`
    <img src="74.png">
    <p style="font-size:30px">74-Itoki Hana<\p>
    <audio controls>
      <source src="74 Itoki Hana.mp3" type="audio/mp3">
      Audio unsupported by browser.
    <\audio>
    `
  },
  {
    title:"Cool About It-boygenius",
    content:`
    <img src="Cool.png">
    <p style="font-size:30px">Cool About It-boygenius<\p>
    <audio controls>
      <source src="Cool About It boygenius.mp3" type="audio/mp3">
      Audio unsupported by browser.
    <\audio>
    `
  },
  {
    title:"Skies Forever Blue-Itoki Hana/Toby Fox",
    content:`
    <img src="skies.png">
    <p style="font-size:30px">Skies Forever Blue- Itoki Hana, Toby Fox<\p>
    <audio controls>
      <source src="Skies Forever Blue Itoki Hana Toby Fox.mp3" type="audio/mp3">
      Audio unsupported by browser.
    <\audio>
    `
  }
]
//Originally I had combined these into one function, but... it screwed up my formatting for some reason and its getting late and i am tired. therefore i just split them and called it a day. my apolocheese but i am abt to fall asleep and i need to be FREAKING DONE with this lol
function content_fill(index){
  var contentf = document.querySelector("#factscontent");
  contentf.innerHTML = content[index].content;
}
function content_fill2(index){
  var contentf = document.querySelector("#musiccontent");
  contentf.innerHTML = contentmus[index].content;
}
content_fill(0);
content_fill2(0);
function addtotopbar(index){
  var bar = document.querySelector("#topbarwindow");
  var titlefact  = content[index];
  var newDiv = document.createElement("div");
  newDiv.innerHTML = `
    <p class= "interactable sidebar-element"> ${titlefact.title}<\p>
  `;
  newDiv.addEventListener("click", function(){
    content_fill(index);
  });
  bar.appendChild(newDiv);
}
function addtotopbar2(index){
  var bar = document.querySelector("#topb2");
  var titlefact  = contentmus[index];
  var newDiv = document.createElement("div");
  newDiv.innerHTML = `
    <p class= "interactable sidebar-element"> ${titlefact.title}<\p>
  `;
  newDiv.addEventListener("click", function(){
    content_fill2(index);
  });
  bar.appendChild(newDiv);
}
for (let i = 0; i < content.length; i++){
    addtotopbar(i)
  }
for (let i = 0; i < contentmus.length; i++){
    addtotopbar2(i)
  }
