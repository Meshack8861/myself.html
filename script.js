window.addEventListener("scroll", ()=>{
    document.querySelector("nav").style.background =
    window.scrollY > 50 
    ? "rgba(0,0,0,0.6)" 
    : "rgba(184, 46, 46, 0)";
});