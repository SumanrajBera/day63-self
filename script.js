const logo = document.querySelector(".logo")
const links = document.querySelector(".links")
const linksP = document.querySelectorAll(".links p")
const aside = document.querySelector("aside")
const menu = document.querySelector(".menu")
const menuIcon = document.querySelector(".menu i")

let closed = true;

let tl;

if (window.innerWidth < 500) {
    aside.appendChild(links)

    gsap.from(logo,{
        x: -100,
        duration: 0.5
    })

    menu.addEventListener("click", function () {
        if (tl && tl.isActive()) return;

        tl = gsap.timeline();

        let iconClass = closed ? "ri-close-line" : "ri-menu-3-fill";
        let asidePos = closed ? "translateX(0%)" : "translateX(100%)";

        menuIcon.classList.remove("ri-close-line", "ri-menu-3-fill");
        menuIcon.classList.add(iconClass);

        tl.from(".menu", {
            opacity: 0,
            scale: 0.1
        });

        tl.to(aside, {
            transform: asidePos
        });

        if (closed) {
            tl.from(".links p", {
                x: 500,
                duration: 0.3,
                stagger: 0.1
            });
        }

        closed = !closed;
    })
}else {
    tl = gsap.timeline()
    tl.from(logo,{
        x: -100,
        duration: 1
    })

    tl.from(linksP, {
        y: -100,
        duration: 1,
        stagger: 0.3
    })
}

