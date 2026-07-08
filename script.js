/* ===========================================
   HAPPY BIRTHDAY AIU ❤️
   script.js - PHẦN 1
===========================================*/

// ===== LẤY CÁC PHẦN TỬ =====

const pages = document.querySelectorAll(".page");

const page1 = document.getElementById("page1");
const page2 = document.getElementById("page2");
const page3 = document.getElementById("page3");
const page4 = document.getElementById("page4");
const page5 = document.getElementById("page5");
const page6 = document.getElementById("page6");

const startBtn = document.getElementById("startBtn");
const openLetter = document.getElementById("openLetter");
const heartBtn = document.getElementById("heartBtn");
const nextImage = document.getElementById("nextImage");

const music = document.getElementById("music");

const envelope = document.querySelector(".envelope");

const hearts = document.getElementById("hearts");
const petals = document.getElementById("petals");

// ===============================
// CHUYỂN TRANG
// ===============================

function showPage(page){

    pages.forEach(p=>{

        p.classList.remove("active");

    });

    page.classList.add("active");

}

// ===============================
// TIM BAY
// ===============================

function createHeart(){

    const heart = document.createElement("div");

    heart.className="heart";

    heart.innerHTML="💗";

    heart.style.left=Math.random()*100+"%";

    heart.style.fontSize=(18+Math.random()*18)+"px";

    heart.style.animationDuration=(5+Math.random()*5)+"s";

    hearts.appendChild(heart);

    setTimeout(()=>{

        heart.remove();

    },9000);

}

setInterval(createHeart,350);

// ===============================
// HOA RƠI
// ===============================

function createPetal(){

    const petal=document.createElement("div");

    petal.className="petal";

    petal.innerHTML="🌸";

    petal.style.left=Math.random()*100+"%";

    petal.style.fontSize=(18+Math.random()*10)+"px";

    petal.style.animationDuration=(6+Math.random()*4)+"s";

    petals.appendChild(petal);

    setTimeout(()=>{

        petal.remove();

    },9000);

}

setInterval(createPetal,450);

// ===============================
// NÚT BẮT ĐẦU
// ===============================

startBtn.addEventListener("click",()=>{

    showPage(page2);

});

// ===============================
// MỞ PHONG BÌ
// ===============================

openLetter.addEventListener("click",()=>{

    envelope.classList.add("open");

    setTimeout(()=>{

        showPage(page3);

    },800);

});/* ===========================================
   HAPPY BIRTHDAY AIU ❤️
   script.js - PHẦN 2
===========================================*/

// ===============================
// BẤM TRÁI TIM
// ===============================

heartBtn.addEventListener("click", () => {

    showPage(page4);

    // Phát nhạc
    music.play().catch(() => {
        console.log("Trình duyệt chặn autoplay.");
    });

    // Sau 5 giây chuyển sang slideshow
    setTimeout(() => {

        showPage(page5);

        startSlideShow();

    }, 5000);

});

// ===============================
// SLIDESHOW
// ===============================

const slideImage = document.getElementById("slideImage");
const slideText = document.getElementById("slideText");

const slides = [

    {
        image: "images/1.jpg",
        text: "Cảm ơn vì đã xuất hiện. ❤️"
    },

    {
        image: "images/2.jpg",
        text: "Cảm ơn vì đã yêu em. ❤️"
    },

    {
        image: "images/3.jpg",
        text: "Mong những năm sau vẫn là chúng ta. ❤️"
    },

    {
        image: "images/4.jpg",
        text: "Chúc mừng sinh nhật Aiu. ❤️"
    },

    {
        image: "images/5.jpg",
        text: "Forever & Always ❤️"
    }

];

let currentSlide = 0;

// ===============================
// HIỂN THỊ ẢNH
// ===============================

function showSlide(index){

    slideImage.style.opacity = 0;

    setTimeout(() => {

        slideImage.src = slides[index].image;

        slideText.innerHTML = slides[index].text;

        slideImage.style.opacity = 1;

    },300);

}

// ===============================
// BẮT ĐẦU
// ===============================

function startSlideShow(){

    currentSlide = 0;

    showSlide(currentSlide);

}

// ===============================
// NÚT TIẾP THEO
// ===============================

nextImage.addEventListener("click",()=>{

    currentSlide++;

    if(currentSlide < slides.length){

        showSlide(currentSlide);

    }else{

        showPage(page6);

        startLoveClock();

    }

});/* ===========================================
   HAPPY BIRTHDAY AIU ❤️
   script.js - PHẦN 3
===========================================*/

// ===============================
// ĐỒNG HỒ YÊU
// ===============================

// Ngày bắt đầu yêu nhau
const loveDate = new Date("2026-03-08T00:00:00");

const daysEl = document.getElementById("days");
const hoursEl = document.getElementById("hours");
const minutesEl = document.getElementById("minutes");
const secondsEl = document.getElementById("seconds");

// Thêm số 0 phía trước
function pad(number){

    return number.toString().padStart(2,"0");

}

// Cập nhật đồng hồ
function startLoveClock(){

    updateLoveClock();

    setInterval(updateLoveClock,1000);

}

function updateLoveClock(){

    const now = new Date();

    let diff = now - loveDate;

    // Nếu mở trước ngày 08/03/2026
    if(diff < 0){

        diff = 0;

    }

    const totalSeconds = Math.floor(diff / 1000);

    const days = Math.floor(totalSeconds / 86400);

    const hours = Math.floor(
        (totalSeconds % 86400) / 3600
    );

    const minutes = Math.floor(
        (totalSeconds % 3600) / 60
    );

    const seconds = totalSeconds % 60;

    daysEl.textContent = days;

    hoursEl.textContent = pad(hours);

    minutesEl.textContent = pad(minutes);

    secondsEl.textContent = pad(seconds);

}

// ===============================
// HIỆU ỨNG TITLE
// ===============================

const titles = [

    "🎂 Happy Birthday Aiu ❤️",

    "❤️ Forever & Always ❤️"

];

let titleIndex = 0;

setInterval(()=>{

    document.title = titles[titleIndex];

    titleIndex++;

    if(titleIndex >= titles.length){

        titleIndex = 0;

    }

},2000);

// ===============================
// LOADING
// ===============================

window.addEventListener("load",()=>{

    const loading = document.getElementById("loading");

    loading.style.display="none";

});

// ===============================
// NGĂN KÉO ẢNH
// ===============================

document.addEventListener("dragstart",(e)=>{

    if(e.target.tagName==="IMG"){

        e.preventDefault();

    }

});

// ===============================
// KẾT THÚC SCRIPT
// ===============================

console.log("Happy Birthday Aiu ❤️");/* ===========================================
   HAPPY BIRTHDAY AIU ❤️
   script.js - PHẦN 4
=========================================== */

// ===============================
// NÚT TRANG ĐẦU HIỆN SAU 2 GIÂY
// ===============================

startBtn.style.display = "none";

window.addEventListener("load", () => {

    setTimeout(() => {

        startBtn.style.display = "inline-block";

        startBtn.animate([
            {
                opacity:0,
                transform:"translateY(20px)"
            },
            {
                opacity:1,
                transform:"translateY(0)"
            }

        ],{

            duration:800,
            fill:"forwards"

        });

    },2000);

});

// ===============================
// HIỆU ỨNG GÕ CHỮ LÁ THƯ
// ===============================

const letterArea = document.querySelector(".letter-text");

const originalLetter = letterArea.innerHTML;

function typeLetter(){

    const temp = document.createElement("div");

    temp.innerHTML = originalLetter;

    const lines = [];

    temp.childNodes.forEach(node=>{

        if(node.outerHTML){

            lines.push(node.outerHTML);

        }

    });

    letterArea.innerHTML = "";

    let i = 0;

    function next(){

        if(i>=lines.length) return;

        letterArea.innerHTML += lines[i];

        letterArea.scrollTop = letterArea.scrollHeight;

        i++;

        setTimeout(next,450);

    }

    next();

}

openLetter.addEventListener("click",()=>{

    setTimeout(typeLetter,900);

});

// ===============================
// SLIDESHOW TỰ CHUYỂN
// ===============================

let autoSlide = null;

function autoGallery(){

    clearInterval(autoSlide);

    autoSlide = setInterval(()=>{

        if(!document.getElementById("page5").classList.contains("active")){

            clearInterval(autoSlide);

            return;

        }

        currentSlide++;

        if(currentSlide >= slides.length){

            clearInterval(autoSlide);

            showPage(page6);

            startLoveClock();

            return;

        }

        showSlide(currentSlide);

    },4000);

}

// Ghi đè hàm cũ
const oldStartSlideShow = startSlideShow;

startSlideShow = function(){

    currentSlide = 0;

    showSlide(currentSlide);

    autoGallery();

};

// ===============================
// THÊM PHÍM MŨI TÊN
// ===============================

document.addEventListener("keydown",(e)=>{

    if(!page5.classList.contains("active")) return;

    if(e.key==="ArrowRight"){

        nextImage.click();

    }

});

// ===============================
// CLICK ẢNH ĐỂ SANG ẢNH TIẾP
// ===============================

slideImage.addEventListener("click",()=>{

    if(page5.classList.contains("active")){

        nextImage.click();

    }

});

// ===============================
// HIỆU ỨNG TIM KHI CLICK
// ===============================

document.addEventListener("click",(e)=>{

    const heart=document.createElement("div");

    heart.innerHTML="❤️";

    heart.style.position="fixed";

    heart.style.left=e.clientX+"px";

    heart.style.top=e.clientY+"px";

    heart.style.pointerEvents="none";

    heart.style.fontSize="24px";

    heart.style.transition="1s";

    heart.style.zIndex="99999";

    document.body.appendChild(heart);

    requestAnimationFrame(()=>{

        heart.style.transform="translateY(-80px) scale(1.8)";

        heart.style.opacity="0";

    });

    setTimeout(()=>{

        heart.remove();

    },1000);

});

// ===============================
// KẾT THÚC
// ===============================

console.log("❤️ Happy Birthday Aiu ❤️");