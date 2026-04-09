let crs = document.querySelector("#cursor");
let crsBlur = document.querySelector("#cursor-blur");
document.addEventListener("mousemove", function (e) {
  crs.style.left = e.x + "px";
  crs.style.top = e.y + "px";
  crsBlur.style.left = e.x - 200+ "px";
  crsBlur.style.top = e.y - 200 + "px";
});

gsap.to("#nav", {
  backgroundColor: "#000",
  duration: 0.5,
  height: "110px",
  scrollTrigger: {
    trigger: "#nav",
    scroll: "body",
    markers: true,
    start: "top -10%",
    end: "top -11%",
    scrub: 2,
  },
});

gsap.to("#main", {
  backgroundColor: "#000",
  scrollTrigger: {
    trigger: "#main",
    scroller: "body",
    markers: true,
    start: "top -25%",
    end: "top -70%",
    scrub: 2,
  },
});
