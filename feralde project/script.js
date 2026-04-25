//para to sa animation ni .left-content
const leftContent = document.querySelector('.left-content');
const rightContent = document.querySelector('.right-content')

window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    const triggerPoint = window.innerHeight * 0.7;

    if(scrollY >= triggerPoint){
        leftContent.classList.add('fade-out');
        rightContent.classList.add('fade-out');
    } else {
        leftContent.classList.remove('fade-out');
        rightContent.classList.remove('fade-out');
    }
})

//image slideshow loop ng right content/image
const images = document.querySelectorAll('.img-card img');
let index = 0;

//kita agad or stagger start
images[0].classList.add('active');

setInterval(() => {
    images[index].classList.remove('active');

    index = (index + 1) % images.length;

    images[index].classList.add('active');
}, 2000);

//para mag stay yung hover sa navbar
const sections = document.querySelectorAll('.section');
const navLinks = document.querySelectorAll('.navlinks ul li a');
const navbar = document.querySelector('#navbar');

const navHeight = navbar.offsetHeight;

const observer = new IntersectionObserver(
    entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');

                navLinks.forEach(link => {
                    link.classList.toggle(
                        'active-nav',
                        link.getAttribute('href') === `#${id}`
                    );
                });
            }
        });
    },
    {
        threshold: 0.6,
        rootMargin: `-${navHeight}px 0px -20% 0px`
    }
);

sections.forEach(section => observer.observe(section));

//show ng navbar kapag scroll up, wala kapag scroll down
const navBar = document.getElementById('#navbar');

let lastScroll = 0;
const delta = 10;

window.addEventListener('scroll', () => {
    const current = window.scrollY;

    if(current <= 0){
        navbar.classList.remove('hide');
        return;
    }

    if(current > lastScroll + delta){
        navbar.classList.add('hide');
    } else if (current < lastScroll - delta){
        navbar.classList.remove('hide');
    }

    lastScroll = current;
});

//pop up window
const openBtn = document.getElementById('openBtn');
const closeBtn = document.getElementById('closeBtn');
const modal = document.getElementById('modal-overlay');
const loginCOn = document.querySelector('.login-page');


openBtn.addEventListener('click', () => {
    modal.classList.add('show-modal');
    document.body.style.overflow = 'hidden';
});

closeBtn.addEventListener('click', () => {
    modal.classList.remove('show-modal');
    document.body.style.overflow = 'auto'
});

loginCOn.addEventListener('click', () => {

    loginCOn.classList.remove('active');
    console.log("click");
})
