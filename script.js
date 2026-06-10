let copy = document.querySelector(".logos-slide").cloneNode(true);
document.querySelector(".logos").appendChild(copy);

const scroll = new LocomotiveScroll({
  el: document.querySelector(".main"),
  smooth: true,
});

function firstPageAnim() {
  let tl = gsap.timeline();

  tl.from(".nav", {
    y: "-10",
    opacity: 0,
    duration: 1.5,
    ease: Expo.easeInOut,
  })
    .to(".boundingelem", {
      y: 0,
      ease: Expo.easeInOut,
      duration: 1.5,
      stagger: 0.2,
      delay: -1,
    })

    .from(".hero-footer", {
      y: -10,
      opacity: 0,
      duration: 1.5,
      delay: -1,
      ease: Expo.easeInOut,
    });
}

function mouseCircleForm() {
  let xprev = 0;
  let yprev = 0;

  let xscale = 1;
  let yscale = 1;
  let timeout;

  window.addEventListener("mousemove", (dets) => {
    clearTimeout(timeout);
    xscale = gsap.utils.clamp(0.9, 1.2, dets.clientX - xprev);
    yscale = gsap.utils.clamp(0.9, 1.2, dets.clientY - yprev);

    xprev = dets.clientX;
    yprev = dets.clientY;

    circleMouseFollow(xscale, yscale);

    timeout = setTimeout(() => {
      document.querySelector(
        ".mini-circle"
      ).style.transform = `translate(${dets.clientX}px, ${dets.clientY}px) scale(1, 1)`;
    }, 100);
  });
}

mouseCircleForm();

function circleMouseFollow(xscale, yscale) {
  window.addEventListener("mousemove", (dets) => {
    document.querySelector(
      ".mini-circle"
    ).style.transform = `translate(${dets.clientX}px, ${dets.clientY}px) scale(${xscale}, ${yscale}) scale(${xscale}, ${yscale})`;
  });
}

const circle = document.querySelector(".mini-circle");

document.addEventListener("mouseleave", () => {
  circle.style.opacity = "0";
  circle.style.pointerEvents = "none";
});
document.addEventListener("mouseenter", () => {
  circle.style.opacity = "1";
});

document.querySelectorAll(".elem").forEach((elem) => {
  let rotate = 0;
  let diffrot = 0;
  let timeout;

  elem.addEventListener("mousemove", (dets) => {
    clearTimeout(timeout);
    let rect = elem.getBoundingClientRect();
    let diff = dets.clientY - rect.top;
    diffrot = dets.clientX - rotate;
    rotate = dets.clientX;

    gsap.to(elem.querySelector("img"), {
      opacity: 1,
      ease: Power3,
      top: diff,
      left: dets.clientX - rect.left,
      rotate: gsap.utils.clamp(-20, 20, diffrot * 0.5),
    });

    timeout = setTimeout(() => {
      gsap.to(elem.querySelector("img"), {
        rotate: 0,
        ease: Power3,
        duration: 0.4,
      });
    }, 100);
  });

  elem.addEventListener("mouseleave", () => {
    gsap.to(elem.querySelector("img"), {
      opacity: 0,
      ease: Power3,
      rotate: 0,
    });
  });
});

const now = new Date();
let hours = now.getHours();
let minutes = now.getMinutes();
const ampm = hours >= 12 ? "PM" : "AM";

hours = hours % 12;
hours = hours ? hours : 12; // 0 => 12
minutes = minutes < 10 ? "0" + minutes : minutes;

const timeString = `${hours}:${minutes}${ampm}`;
document.querySelector(".current-time").innerText = timeString;

circleMouseFollow();
firstPageAnim();
