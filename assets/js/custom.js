// Add an event listener to track scrolling
window.addEventListener("scroll", function () {
	var navbar = document.querySelector(".navbar");
	// Add the 'scrolled' class if user scrolls down 50px or more
	if (window.scrollY > 10) {
		navbar.classList.add("scrolled");
	} else {
		navbar.classList.remove("scrolled");
	}
});


const swiper = new Swiper(".historySwiper", {

slidesPerView:3.2,
spaceBetween:30,

navigation:{
nextEl:".history-next",
prevEl:".history-prev",
},

breakpoints:{
320:{slidesPerView:1},
768:{slidesPerView:2},
992:{slidesPerView:3.2}
},

on:{
init:function(){
updateProgress(this);
},

slideChange:function(){
updateProgress(this);
}

}

});

function updateProgress(swiper){

let totalSlides = swiper.slides.length;
let currentIndex = swiper.activeIndex + 1;

let progress = (currentIndex / totalSlides) * 100;

document.querySelector(".progress-line").style.width = progress + "%";

}
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const targetId = this.getAttribute('href');
    const target = document.querySelector(targetId);

    if (target) {
      e.preventDefault();

      const headerHeight = document.querySelector('#mainNavbar')?.offsetHeight || 100;
      const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerHeight;

      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
      });

      // 👉 Offcanvas close after click (mobile)
      const offcanvasElement = document.getElementById('offcanvasNavbar');
      const offcanvas = bootstrap.Offcanvas.getInstance(offcanvasElement);

      if (offcanvas) {
        offcanvas.hide();
      }
    }
  });
});


document.addEventListener("DOMContentLoaded", function () {

  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll(".nav-menu-items .nav-link");

  function activateMenu() {
    let scrollY = window.pageYOffset;
    let foundActive = false;

    sections.forEach(current => {
      const sectionHeight = current.offsetHeight;
      const sectionTop = current.offsetTop - 150;
      const sectionId = current.getAttribute("id");

      if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {

        navLinks.forEach(link => {
          link.classList.remove("active");

          if (link.getAttribute("href") === `#${sectionId}`) {
            link.classList.add("active");
            foundActive = true;
          }
        });

      }
    });

    if (!foundActive) {
      navLinks.forEach(link => link.classList.remove("active"));
    }
  }

  window.addEventListener("scroll", activateMenu);

});

new WOW().init();


document.addEventListener("DOMContentLoaded", function () {

  const items = document.querySelectorAll('.function-item');
  const image = document.getElementById('featureImage');
  const imageBox = document.querySelector('.function-image');

  let currentImage = "";
  let isAnimating = false;

  // 🔥 1. Preload all images (no delay issue)
  items.forEach(item => {
    const img = new Image();
    img.src = item.getAttribute('data-img');
  });

  // 🔥 2. Set initial position + image
  function setInitialState() {
    const activeItem = document.querySelector('.function-item.active') || items[0];

    if (!activeItem) return;

    const imgSrc = activeItem.getAttribute('data-img');

    image.src = imgSrc;
    currentImage = imgSrc;

    const itemTop = activeItem.offsetTop;
    imageBox.style.top = itemTop + "px";
  }

  // wait for layout/images
  window.addEventListener("load", setInitialState);

  // 🔥 3. Hover interaction (smooth + bug-free)
  items.forEach(item => {
    item.addEventListener('pointerenter', () => {

      const newImage = item.getAttribute('data-img');

      // prevent repeat + animation conflict
      if (newImage === currentImage || isAnimating) return;

      isAnimating = true;
      currentImage = newImage;

      // active class update
      items.forEach(el => el.classList.remove('active'));
      item.classList.add('active');

      // smooth fade out
      image.style.opacity = 0;

      setTimeout(() => {
        image.src = newImage;
        image.style.opacity = 1;
        isAnimating = false;
      }, 200);

      // move image to hovered item
      const itemTop = item.offsetTop;
      imageBox.style.top = itemTop + "px";
    });
  });

});

const faqItems = document.querySelectorAll('#faqAccordion .accordion-item');
const btn = document.getElementById('faqToggleBtn');

let expanded = false;

/* hide items after 4 */

faqItems.forEach((item,index)=>{
if(index > 3){
item.style.display = "none";
}
});

btn.addEventListener("click",function(e){

e.preventDefault();

expanded = !expanded;

faqItems.forEach((item,index)=>{

if(index > 3){
item.style.display = expanded ? "block" : "none";
}

});

btn.textContent = expanded 
? "Weniger anzeigen" 
: "Mehr erfahren";

});



