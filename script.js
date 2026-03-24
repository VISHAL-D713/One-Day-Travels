// // gsap.to(".container:not(.another)", {
// //   scale: 0.9,
// //   opacity: 0,
// //   transformOrigin: "top center",
// //   scrollTrigger: {
// //     trigger: ".container:not(.another)",
// //     start: "top 65%",
// //     end: "+=300",
// //     scrub: true,
// //     markers: true
// //   }
// // })
ScrollTrigger.defaults({
  markers: false
});

// gsap.to(".container:not(.another)",{

//     scale:0.9,
//     opacity:0,

//     scrollTrigger:{
//         trigger:".container:not(.another)",
//         scroller:"body",
//         markers:true,
//         markers: {
//     startColor: "green",
//     endColor: "red",
//     fontSize: "29px"
//     },
//         start:"top 9%",

//         scrub:true
//     }

// })
// gsap.to(".container.another",{

//     scale:0.9,
//     opacity:0,

//     scrollTrigger:{
//         trigger:".container.another",
//         scroller:"body",
//         markers:true,
//         markers: {
//     startColor: "green",
//     endColor: "red",
//     fontSize: "29px"
//     },
//         start:"top 15%",
//         scrub:true
//     }

// })

// // gsap.to(".container.another", {
// //   scale: 0.7,
// //   opacity: 0,
// //   transformOrigin: "top center",
// //   scrollTrigger: {
// //     trigger: ".container.another",
// //     start: "top -25%",
// //     end: " +=400",
// //     scrub: true,
// //     markers: true
// //   }
// // })

gsap.to(".new .pic",{
  y:250,
  scale:0.9,

  scrollTrigger:{
    trigger:".new",
    scroller:"body",
    // markers:true,
   start:"bottom 85%",
   scrub:true
  


  }
})

gsap.to(".main-heading h2",{

  y:50,
  scale:0.8,
  delay:10,
  scrollTrigger:{
    trigger:".main-heading",
    start:"top 500%",
    end:"bottom 100%",
   
    scrub:true
  }
  })




gsap.utils.toArray(".container").forEach((section) => {
  gsap.to(section, {
    scale: 0.9,
    opacity: 0,
    scrollTrigger: {
      trigger: section,
      start: "top 5%",
      end: "+=600",
      scrub: true
    }
  });
});








// gsap.registerPlugin(ScrollTrigger);
// const options=gsap.utils.toArray(".option")

// gsap.to(options,{
//   xPercent:-100*(options.length-1),
//   ease:"none",
//   scrollTrigger:{
//     trigger:".options",
//     pin:true,
//     scrub:true,
//     end:()=>"+="+window.innerWidth*options.length
//   }
// })

gsap.registerPlugin(ScrollTrigger);

const options = gsap.utils.toArray(".option");

const container = document.querySelector(".options");
const scrollLength = container.scrollWidth - window.innerWidth;

gsap.to(options, {
  x: -scrollLength,
  ease: "none",
  scrollTrigger: {
    trigger: container,
    pin: true,
    scrub: true,
    start: "top top",
    end: "+=" + scrollLength
  }
});




// gsap.registerPlugin(ScrollTrigger);

// const options = gsap.utils.toArray(".option");

// gsap.to(options, {
//   x: () => {
//     return -(
//       document.querySelector(".options").scrollWidth -
//       window.innerWidth
//     );
//   },
//   ease: "none",
//   scrollTrigger: {
//     trigger: ".options",
//     pin: true,
//     scrub: true,
//     start: "top top",
//     end: () =>
//       "+=" +
//       (document.querySelector(".options").scrollWidth -
//         window.innerWidth)
//   }
// });
gsap.fromTo(
  ".new .pic",
  {
    fontSize:15,
    color: "#fafafaff"
  },
  {
    fontSize:90,
    fontWeight:500,
    color: "#000000ff",
    ease: "none",
    scrollTrigger: {
      trigger: ".new",
      start: "top 57%",
      end: "top 40%",
      scrub: 1,
     
    }
  }
);




// const video=document.querySelector(".bg-video")
// const o=document.querySelectorAll(".option")

// let activeSrc=''
// o.forEach(e=>{
//   e.addEventListener("mouseenter",()=>{
//     const src=e.dataset.video
//       if (!src || src === activeSrc) return;

//     video.style.opacity = 0;

//     setTimeout(() => {
//       video.src=src
//       video.play()
//       video.style.opacity=1
//       activeSrc=src
//     }, 3000);
//   })
// })





// const heading = document.querySelector(".gallery h2");

// const obs = new IntersectionObserver((a) => {
//   a.forEach((b) => {
//     if (b.isIntersecting) {
//       b.target.classList.add("visible");
//       b.target.classList.remove("not-visible");

//       setTimeout(() => {
//         heading.style.scale = 0.8;
//       }, 1600);
//     } else {
//       heading.style.scale = 0;
//     }
//   });
// });



