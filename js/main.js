gsap.registerPlugin(ScrollTrigger);

// Burger layers separate as you scroll through the hero
gsap.to(".l1", {
  y: -90,
  rotate: -4,
  scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: 1 },
});
gsap.to(".l2", {
  y: -25,
  x: -35,
  rotate: 3,
  scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: 1 },
});
gsap.to(".l3", {
  y: 35,
  x: 35,
  rotate: -3,
  scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: 1 },
});
gsap.to(".l4", {
  y: 95,
  rotate: 4,
  scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: 1 },
});

// Fade sections in as they enter the viewport
gsap.utils.toArray(".reveal, .item, .card").forEach((el) => {
  gsap.from(el, {
    y: 60,
    opacity: 0,
    duration: 1,
    scrollTrigger: { trigger: el, start: "top 88%" },
  });
});
