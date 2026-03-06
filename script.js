const world = document.getElementById("world")
const music = document.getElementById("music")

function openCard(){

document.getElementById("env").style.display="none"
document.getElementById("card").style.display="block"

music.play().catch(()=>{})

}

/* hiệu ứng 3D */

document.addEventListener("mousemove",(e)=>{

const x = (window.innerWidth/2 - e.clientX)/30
const y = (window.innerHeight/2 - e.clientY)/30

world.style.transform = `rotateY(${x}deg) rotateX(${y}deg)`

})

window.addEventListener("deviceorientation",(event)=>{

let tiltX = event.beta || 0
let tiltY = event.gamma || 0

world.style.transform = `rotateX(${tiltX/15}deg) rotateY(${tiltY/15}deg)`

})

const texts=[

"Chúc em luôn xinh đẹp 🌸",
"Chúc em luôn hạnh phúc ❤️",
"Chúc em luôn rạng rỡ ✨",
"Chúc em thật nhiều niềm vui 😊",
"Anh luôn trân trọng em 💕"

]

function createText(){

const text=document.createElement("div")

text.className="text-fall"

text.innerText=texts[Math.floor(Math.random()*texts.length)]

text.style.left=Math.random()*100+"vw"

text.style.fontFamily="Dancing Script"

text.style.color="#ff2e63"

text.style.fontSize=(20+Math.random()*10)+"px"

text.style.animationDuration=(5+Math.random()*4)+"s"

world.appendChild(text)

setTimeout(()=>text.remove(),9000)

}

function createHeart(){

const heart=document.createElement("div")

heart.className="heart-up"

heart.innerHTML="❤️"

heart.style.left=Math.random()*100+"vw"

heart.style.fontSize=(15+Math.random()*20)+"px"

heart.style.animationDuration=(4+Math.random()*3)+"s"

world.appendChild(heart)

setTimeout(()=>heart.remove(),7000)

}

function createFlower(){

const flower=document.createElement("div")

flower.className="flower-up"

flower.innerHTML="🌸"

flower.style.left=Math.random()*100+"vw"

flower.style.fontSize=(20+Math.random()*10)+"px"

flower.style.animationDuration=(4+Math.random()*3)+"s"

world.appendChild(flower)

setTimeout(()=>flower.remove(),7000)

}

let textSpeed=200

function textLoop(){

createText()

if(textSpeed>300){
textSpeed-=40
}

setTimeout(textLoop,textSpeed)

}

textLoop()

setInterval(createHeart,900)
setInterval(createFlower,1100)

function firework(){

for(let i=0;i<40;i++){

const spark=document.createElement("div")

spark.innerHTML="✨"

spark.style.position="absolute"

spark.style.left="50%"
spark.style.top="50%"

spark.style.fontSize="20px"

const x=(Math.random()-0.5)*500
const y=(Math.random()-0.5)*500

spark.animate([

{transform:"translate(0,0)",opacity:1},

{transform:`translate(${x}px,${y}px)`,opacity:0}

],{

duration:1200

})

world.appendChild(spark)

setTimeout(()=>spark.remove(),1200)

}

}