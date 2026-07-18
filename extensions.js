const extensions = [
{
name:"DevLens",
description:"Quickly inspect page layouts and visualize element boundaries.",
icon:"fa-solid fa-code",
color:"#d8f2c6",
active:true
},
{
name:"StyleSpy",
description:"Instantly analyze and copy CSS from any webpage element.",
icon:"fa-solid fa-code-compare",
color:"#c9e9ff",
active:true
},
{
name:"SpeedBoost",
description:"Optimizes browser resource usage.",
icon:"fa-solid fa-gauge-high",
color:"#ffd7d7",
active:false
},
{
name:"JSONWizard",
description:"Formats and validates JSON.",
icon:"fa-solid fa-file-code",
color:"#f5c8f0",
active:true
},
{
name:"TabMaster Pro",
description:"Organizes browser tabs.",
icon:"fa-solid fa-box",
color:"#dac8ff",
active:true
},
{
name:"ViewportBuddy",
description:"Simulates different resolutions.",
icon:"fa-solid fa-up-right-from-square",
color:"#bcd6ff",
active:false
},
{
name:"Markup Notes",
description:"Annotate webpages.",
icon:"fa-solid fa-note-sticky",
color:"#8ce6ff",
active:true
},
{
name:"GridGuides",
description:"Alignment guides.",
icon:"fa-solid fa-table-cells-large",
color:"#cbc5ff",
active:false
},
{
name:"Palette Picker",
description:"Extract color palettes.",
icon:"fa-solid fa-palette",
color:"#9ef2d6",
active:true
},
{
name:"LinkChecker",
description:"Detect broken links.",
icon:"fa-solid fa-link",
color:"#ffd9be",
active:true
},
{
name:"DOM Snapshot",
description:"Capture DOM.",
icon:"fa-solid fa-camera",
color:"#8befff",
active:false
},
{
name:"ConsolePlus",
description:"Advanced developer console.",
icon:"fa-solid fa-terminal",
color:"#b5ffb2",
active:true
}
];

let currentFilter = "all";

const cards = document.getElementById("cards");

function renderCards(){

cards.innerHTML="";

let list = extensions;

if(currentFilter==="active"){
list = extensions.filter(e=>e.active);
}

if(currentFilter==="inactive"){
list = extensions.filter(e=>!e.active);
}

list.forEach((item,index)=>{

const realIndex = extensions.indexOf(item);

cards.innerHTML += `
<div class="card">

<div class="head">

<div class="icon" style="background:${item.color}">
<i class="${item.icon}"></i>
</div>

<div class="info">
<h2>${item.name}</h2>
<p>${item.description}</p>
</div>

</div>

<div class="bottom">

<button class="remove" data-index="${realIndex}">
Remove
</button>

<div class="switch ${item.active?'active':''}" data-index="${realIndex}"></div>

</div>

</div>
`;

});

document.querySelectorAll(".switch").forEach(sw=>{

sw.onclick=()=>{

const i = sw.dataset.index;

extensions[i].active = !extensions[i].active;

renderCards();

}

});

document.querySelectorAll(".remove").forEach(btn=>{

btn.onclick=()=>{

const i = btn.dataset.index;

extensions.splice(i,1);

renderCards();

}

});

}

renderCards();

const buttons=document.querySelectorAll(".filters button");

buttons.forEach(btn=>{

btn.onclick=()=>{

buttons.forEach(b=>b.classList.remove("active"));

btn.classList.add("active");

const text=btn.textContent.toLowerCase();

if(text==="all") currentFilter="all";

if(text==="active") currentFilter="active";

if(text==="inactive") currentFilter="inactive";

renderCards();

}

});
const settingsBtn = document.getElementById("settingsBtn");
const settingsMenu = document.getElementById("settingsMenu");

settingsBtn.addEventListener("click", function (e) {
    e.stopPropagation();
    settingsMenu.classList.toggle("show");
});

document.getElementById("darkMode").addEventListener("click", function () {
    document.body.classList.remove("light");
    localStorage.setItem("theme", "dark");
    settingsMenu.classList.remove("show");
});

document.getElementById("lightMode").addEventListener("click", function () {
    document.body.classList.add("light");
    localStorage.setItem("theme", "light");
    settingsMenu.classList.remove("show");
});

window.addEventListener("load", function () {
    if (localStorage.getItem("theme") === "light") {
        document.body.classList.add("light");
    }
});

document.addEventListener("click", function (e) {
    if (
        !settingsBtn.contains(e.target) &&
        !settingsMenu.contains(e.target)
    ) {
        settingsMenu.classList.remove("show");
    }
});

    