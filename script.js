var tablinks = document.getElementsByClassName("tab-links");
var tabcontents = document.getElementsByClassName("tab-contents");

function opentab(tabname) {
    for (tablink of tablinks) {
        tablink.classList.remove("active-links");
    }
    for (tabcontent of tabcontents) {
        tabcontent.classList.remove('active-tab');
    }
    event.currentTarget.classList.add("active-links");
    document.getElementById(tabname).classList.add("active-tab");

}

const navBar = document.getElementById("navbar");
const menubar = document.querySelector(".menubar");
const toggleNavbar = () => {
    navBar.classList.toggle("active");
};
menubar.addEventListener("click", () => toggleNavbar());


const scriptURL = 'https://script.google.com/macros/s/AKfycbw4Vay8WLA8rc9A0F--enF-32bFPMruUvQnFJ8zl8EihK4HcYUYjysVz3kkC1uEztk5/exec'
const form = document.forms['submit-to-google-sheet']
const msg = document.getElementById("msg")






form.addEventListener('submit', e => {
    e.preventDefault();

    // 👉 1. Form ka data pehle save kar lo
    const formData = new FormData(form);

    // 👉 2. Message turant show karo
    msg.innerHTML = "Message sent successfully";

    // 👉 3. Form ko turant reset karo (Google sheet ke data par effect nahi)
    form.reset();

    // 👉 4. Message ko 5 sec baad hide karo
    setTimeout(() => {
        msg.innerHTML = "";
    }, 5000);

    // 👉 5. Ab fetch me saved formData bhejo
    fetch(scriptURL, {
            method: 'POST',
            body: formData
        })
        .then(() => {
            console.log("Saved to sheet");
        })
        .catch(error => console.error('Error!', error.message));
});


let mm = gsap.matchMedia();

// Desktop only animations (728px and above)
mm.add("(min-width: 728px)", () => {
    function aboutanimate() {
        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: "#about",
                scroller: "body",
                start: "top 30%",
                // markers: true
                // scrub: 1
            }
        });

        tl.from("#about .container .row", {
            y: 200,
            duration: 1.5,
            opacity: 0
        });

        tl.from("#about .container .row .tab-titles p", {
            y: 100,
            duration: 1.5,
            opacity: 0,
            stagger: 0.2
        }, "-=0.5");

    }
    aboutanimate();





    // -- -- -- - homeanimation-----------

    gsap.from('#navbar ul li', {
        y: -20,
        stagger: 0.2,
        duration: 0.5,
        opacity: 0
    }, )

    gsap.from('nav .logo', {
        x: -100,
        duration: 2,
        opacity: 0

    }, )
    gsap.from('.home .header-text', {
        x: -100,
        duration: 3,
        opacity: 0
    }, )

    gsap.from('.home .bg-img', {
        x: "100 % ",
        duration: 3,
        opacity: 0
    })

    // console.log(gsap);





    // -- --servicesaimation-- -- -- --


});




var swiper = new Swiper(".mySwiper", {
    slidesPerView: 3,
    spaceBetween: 30,
    pagination: {
        el: ".swiper-pagination",
        clickable: true,
    },
});