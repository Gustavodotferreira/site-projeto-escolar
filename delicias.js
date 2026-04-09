document.addEventListener('DOMContentLoaded', function() {
    const produtosLink = document.querySelector('#menu > li:nth-child(2) > a');
    const submenu = document.getElementById('submenu');
    submenu.style.display = 'none';

    produtosLink.addEventListener('click', function(e) {
        e.preventDefault();
        submenu.style.display = submenu.style.display === 'block' ? 'none' : 'block';
    });

    document.addEventListener('click', function(e) {
        if (!produtosLink.contains(e.target) && !submenu.contains(e.target)) {
            submenu.style.display = 'none';
        }
    });
});
document.addEventListener('DOMContentLoaded', function() {
let currentIndex = 0;
const totalItems = 4;
const carouselInner = document.getElementById('carousel-inner');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
let intervalId;

function showSlide(index) {
    carouselInner.style.transform = `translateX(-${index * 100}vw)`;
}

function nextSlide() {
    currentIndex = (currentIndex + 1) % totalItems;
    showSlide(currentIndex);
}

function prevSlide() {
    currentIndex = (currentIndex - 1 + totalItems) % totalItems;
    showSlide(currentIndex);
}

function startAutoSlide() {
    intervalId = setInterval(nextSlide, 3000);
}

function stopAutoSlide() {
    clearInterval(intervalId);
}

prevBtn.addEventListener('click', () => {
    stopAutoSlide();
    prevSlide();
    startAutoSlide();
});
nextBtn.addEventListener('click', () => {
    stopAutoSlide();
    nextSlide();
    startAutoSlide();
});

window.addEventListener('resize', () => showSlide(currentIndex));

showSlide(currentIndex);
startAutoSlide();}
);
addEventListener('DOMContentLoaded', function() {
$('.testimonial-slider').slick({
            dots: true,
            infinite: true,
            speed: 300,
            slidesToShow: 3,
            slidesToScroll: 1,
            centerMode : true,
            centerPadding : '0',
            autoplay : false ,
            autoplaySpeed : 1500,
            prevArrow : '<button class="slick-prev" type = "button"><i class="fa-solid fa-angle-left"></i></button>',
            nextArrow : '<button class="slick-next" type = "button"><i class="fa-solid fa-angle-right"></i></button>',
            responsive: [
                {
                    breakpoint: 1024,
                    settings: {
                        slidesToShow: 2,
                        slidesToScroll: 3,
                        infinite: true,
                        dots: true
                    }
                },
                {
                    breakpoint: 600,
                    settings: {
                        slidesToShow: 1,
                        slidesToScroll: 2
                    }
                },
                {
                    breakpoint: 480,
                    settings: {
                        slidesToShow: 1,
                        slidesToScroll: 1
                    }
                }
               
            ]
        });
    });