window.onload = () => {
  const c = setTimeout(() => {
    document.body.classList.remove("not-loaded");

    const titles = ('Hola, wala ka naman pong choice e 😂 ako lang po dapat forever mo HAHAHAHA so ayon sana magustohan mo po, Hi maganda kong girlfriend I love You so Much Happy Valentines po, Ahmm So ayon hindi ko na papatagalin pa subrang saya ko po kasi ikaw yung nandiyan subrang saya kasi binigyan mo po ako ng chance mahalin ka hindi ko po sasayangin yun mamahalin kita araw araw baby mwaaa ng walang takot at walang halong pag sasawa I promise that I will stay and prove to you that I\'m always here and I\'m not going to leave you. I will stay with you even at your lowest, no matter how hard the situation is. Even your words hurt me, but as long as I know that theres a reason behind all your actions towards me, I will stay. I will never get tired of understanding you, and I will always stay with you. Ahm gusto ko lang po mag sorry sa mga actions ko nong mga nakaraan, ayaw ko lang po mawala ka e I mean gusto ko ikaw na lang, girlfriend n kita waahhhhhhh I love you so much, nag seselos po kasi ako kaya 😅, always remember na worth it ka ha, proud ako sayo galingan mo lagi number 1 supporter mo ako sa mga gagawin mo, ahmm galingan mo lang lagi abutin mo mga pangarap mo ha, naabot mo na si kian e kimi lang 😂, ikaw pala yung pangarap ko tinupad mo lang po, alam kong/alam natin na walang relationship na hindi nag aaway kaya pakiusap, pag nag aaway tayo mas piliin natin ayusin ha🥹 I know hindi ako yung first love mo sorry na late ako ng dating I mean na sa perfect timing ba? HAHAHA, i wanna be your forever baby, I wanna be your last love forever love? I love you so much my everything mwuahh mahal na mahal kita mwuahh💗 -hold for 3 secs- this music say it all').split('');
    const titleElement = document.getElementById('title');
    let index = 0;

    function appendTitle() {
      if (index < titles.length) {
        titleElement.innerHTML += titles[index];
        index++;
        setTimeout(appendTitle, 30); 
      }
    }

    appendTitle();

    clearTimeout(c);
  }, 1000);
};


let pressTimer;
const longPressTime = 3000; // 3 seconds

function startPress() {
  pressTimer = setTimeout(() => {
    window.open("https://youtu.be/cS9lEZrtAFw?si=d8tawPtAmkrzrJLy");
  }, longPressTime);
}

function cancelPress() {
  clearTimeout(pressTimer);
}

// For mobile
document.addEventListener("touchstart", startPress);
document.addEventListener("touchend", cancelPress);
document.addEventListener("touchmove", cancelPress);

// For desktop
document.addEventListener("mousedown", startPress);
document.addEventListener("mouseup", cancelPress);
document.addEventListener("mouseleave", cancelPress);
