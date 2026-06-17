function openLetter(){
document.getElementById("landing").style.display="none";
document.getElementById("letter").style.display="block";
}

function showStars(){

document.getElementById("letter").style.display="none";
document.getElementById("starsPage").style.display="block";

const messages = [

"You have the most beautiful smile ❤️",
"You are my favourite person ❤️",
"I love our late night calls ❤️",
"Thank you for always supporting me ❤️",
"I am proud of you ❤️",
"You make me feel safe ❤️",
"I love your laugh ❤️",
"I love your voice ❤️",
"You are my home ❤️",
"You make life brighter ❤️",
"I adore your kindness ❤️",
"You are incredibly handsome ❤️",
"You make me feel loved ❤️",
"I love our memories ❤️",
"I love your heart ❤️",
"I love your ambition ❤️",
"You inspire me ❤️",
"You are my best friend ❤️",
"I choose you every day ❤️",
"You are my forever ❤️",
"I can't wait for our future ❤️",
"Thank you for loving me ❤️",
"Happy 23rd Birthday Baby ❤️"

];

const stars = document.getElementById("stars");

messages.forEach(msg=>{

const star = document.createElement("div");

star.className="star";

star.innerHTML="⭐";

star.onclick=function(){

const text = document.createElement("div");

text.className="message";

text.innerHTML=msg;

this.appendChild(text);

};

stars.appendChild(star);

});

}
