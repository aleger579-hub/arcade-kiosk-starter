// Arcade Kiosk
// YOUR CODE goes below. Run it by opening index.html in Chrome, then open the Console (F12c
// console.log("Connected!");

// const { createElement } = require("react");

// const player = {
//     name:"Pixel Pat",
//     tickets:120,
//     isPlaying:true
// }
// console.log(player);
// console.log(player.name);

// console.log(document.title);
// console.log(typeof document)
// ;

const tickets=document.getElementById("tickets");
console.log(tickets);
console.log(typeof tickets);
console.log(tickets.textContent);
console.log(tickets.tagName);
console.dir(tickets);

const statusBadge=document.querySelector(".status");
const pageTitle=document.querySelector("h1");
const topPrize=document.querySelector(".prize");
// console.log(topPrize.textContent);

// const typo=document.querySelector(".status");
// console.log(typo);

//kiosk report
// const playerName=document.querySelector("#player-name");

// console.log("=== Kiosk Report ===");
// console.log(`Page: ${document.title}`);
// console.log(`Player: ${playerName.textContent}`);
// console.log(`Tickets: ${tickets.textContent}`);
// console.log(`Status: ${status.textContent}`);
// console.log(`Top Prize: ${topPrize.textContent}`);
// const coupon=document.querySelector("#coupon");
// if (coupon===null){
//     console.error("Missing #coupon. Check the HTML");
// }
// else {
//     console.log(`Coupon: ${coupon.textContent}`)
// }





//Day 2
// console.log(pageTitle.textContent);
// pageTitle.textContent="My Arcade";

tickets.textContent="150"

console.log(typeof tickets.textContent);
console.log(tickets.textContent+10);
console.log(Number(tickets.textContent)+10);

statusBadge.textContent="<strong>VIP</strong>";
statusBadge.innerHTML="<strong>VIP</strong>";
console.log(statusBadge.textContent);
console.log(statusBadge.innerHTML);

// tickets.textContent("150");
// getElementById("ticket").textContent="5";
// const tickets=document.getElementById("tickets");

tickets.textContent=Number(tickets.textContent)+50;
const ticketCount=tickets.textContent
if (ticketCount>=200){
    statusBadge.textContent= "Prize unlocked!";
}
else {
    statusBadge.textContent= "Keep playing!";
}

topPrize.innerHTML="<s>Giant Panda Plush</s> SOLD OUT"





// Day 3
// pageTitle.style.color="#ooff88";
// pageTitle.style.backgroundColor="#000000";

tickets.classList.add("highlight");
console.log(tickets.classList.contains("highlight"));
tickets.classList.remove("highlight");
console.log(tickets.classList.contains("highlight"));

const theme = "light";
if(theme==="light") {
    document.body.classList.add("light")
}
else {
    document.body.classList.add("dark")
}

const header=document.querySelector(".kiosk-header");
const badge = document.createElement("p");
console.log(badge);
badge.textContent=`Theme: ${theme}`;
badge.classList.add("theme-badge");
header.append(badge);

const prizeList=document.getElementById("prize-list")
const newPrize = document.createElement("li");
newPrize.textContent=`Mystery Box`;
newPrize.classList.add("prize");
prizeList.append(newPrize);

tickets.setAttribute("title","Tickets you can spend");
console.log(tickets.getAttribute("id"));

const banner=document.getElementById("bonus-banner");
console.log(banner.hasAttribute("hidden"));
banner.removeAttribute("hidden");
console.log(banner.hasAttribute("hidden"));
console.log(tickets.getAttribute("id"));

// BUTTON SUMMONING
const themeButton=document.createElement("button");
themeButton.textContent="Switch Theme";
themeButton.setAttribute("type","button");
themeButton.setAttribute("title","Clicking comes next week");
themeButton.setAttribute("disabled","");
themeButton.classList.add("theme-button");
header.append(themeButton);

// ADDING PRIZES
const popcornBag = document.createElement("li");
popcornBag.textContent=`Bag o' Popcorn`;
popcornBag.classList.add("prize");
prizeList.append(popcornBag);

const baseballHat = document.createElement("li");
baseballHat.textContent=`Baseball Hat`;
baseballHat.classList.add("prize","highlight");
prizeList.append(baseballHat);
banner.textContent="25% off LIMITED EDITION Baseball Hat!"

// Day 4
function sayHi(){
    console.log("Clicked!")
}
pageTitle.addEventListener("click",sayHi)


// THEME BUTTON AND APPEARANCE COMPLETION
themeButton.removeAttribute("disabled");
themeButton.setAttribute("title","Switch light and dark");

function switchTheme(){
    document.body.classList.toggle("light");
    if(document.body.classList.contains("light")){
        badge.textContent=`Theme: light`
    }
    else{
        badge.textContent=`Theme: dark`
    }
}
themeButton.addEventListener("click",switchTheme);


// HOVER COLOR CHANGE
function glowOn(){
    tickets.classList.add("highlight");
}
function glowOff(){
    tickets.classList.remove("highlight");
}

tickets.addEventListener("mouseover",glowOn);
tickets.addEventListener("mouseout",glowOff);

function hideBanner(){
    banner.setAttribute("hidden","");
}
banner.addEventListener("dblclick",hideBanner);

const playerCard=document.querySelector(".player-card");
const ticketMachine=document.createElement("button");
ticketMachine.textContent=`+10 tickets`;
ticketMachine.setAttribute("type","button");
ticketMachine.classList.add("theme-button");
playerCard.append(ticketMachine);

function addTickets() {
    tickets.textContent=Number(tickets.textContent)+10;
    if (Number(tickets.textContent)>=250){
        statusBadge.textContent= "Jackpot!";
    } else{
        statusBadge.textContent="Keep playing!"
    }
}
ticketMachine.addEventListener("click",addTickets)














