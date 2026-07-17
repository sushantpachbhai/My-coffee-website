let openbtn = document.querySelector(".open-btn");
let closebtn = document.querySelector(".close-btn");
openbtn.addEventListener("click",()=>{
    document.querySelector(".nav-left").classList.toggle("pressed");
});
closebtn.addEventListener("click",()=>{
    document.querySelector(".nav-left").classList.toggle("pressed");
});


const swiper = new Swiper('.swiper', {
  loop: true,
  spaceBetween : 30,
  grabCursor: true,

  // If we need pagination
  pagination: {
    el: '.swiper-pagination',
    clickable: true,
    dynamicBullets: true,
  },

  // Navigation arrows
  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },

  breakpoints : {
    0:{
      slidesPerView: 1
    },
    750:{
      slidesPerView: 2
    },
    1025:{
      slidesPerView: 3
    }
  }
});