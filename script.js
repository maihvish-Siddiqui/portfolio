const menuIcon = document.querySelector(".menu-icon");
const navItems = document.querySelector(".nav-items");
const navLinks = document.querySelectorAll(".nav-items a");
const menu = document.querySelector(".menu-icon i");

const contactBtn = document.querySelector(".contact-btn");
const contactForm = document.querySelector(".contact-form");

const slider = document.querySelector(".project-cards");
const cards = document.querySelectorAll(".project-card");
const dots = document.querySelectorAll(".dot");

menuIcon.addEventListener("click", ()=>{
    navItems.classList.toggle("active");
    if(navItems.classList.contains("active")){
        menu.classList.replace("fa-bars","fa-xmark");
    } else{
        menu.classList.replace("fa-xmark","fa-bars");
    }
});

navLinks.forEach((link) => {
    link.addEventListener("click", () => {
        navItems.classList.remove("active");
        menu.classList.replace("fa-xmark", "fa-bars");
    });

});

if (slider) {
    slider.addEventListener("scroll", () => {
        const cardWidth = cards[0].offsetWidth + 20;
        const index = Math.round(slider.scrollLeft / cardWidth);
        dots.forEach(dot => dot.classList.remove("active"));
        if(dots[index]){
            dots[index].classList.add("active");
        }
    });
    
    dots.forEach((dot,index)=>{
        dot.addEventListener("click",()=>{
            slider.scrollTo({
                left:index*(cards[0].offsetWidth+20),
                behavior:"smooth"
            });
        });
    });
}

contactBtn.addEventListener("click", () => {
    contactForm.classList.toggle("show");
    if(contactForm.classList.contains("show")) {
        contactBtn.textContent = "Close Form";
    } else {
        contactBtn.textContent = "Let's Talk";
    }
});

