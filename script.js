const entities = [
    {
        text: 'Rostov-on-Don, Admiral',
        image: 'https://besthqwallpapers.com/Uploads/11-4-2018/47992/dark-gray-fluffy-cat-bokeh-default-cat-cute-animals-breed-of-fluffy-cats.jpg',
        projectTitle: 'Василич',
        description: 'Кот кота видит из далека',
        area: '81 m2',
        repairTime: '3.5 months',
        repairCost: '+100500'
    },
    {
        text: 'Sochi Thieves',
        image: 'https://a-static.besthdwallpaper.com/scared-kitten-wallpaper-2560x2048-85267_33.jpg',
        projectTitle: 'Котович',
        description: 'пушистый кот',
        area: '120 m2',
        repairTime: '6 months',
        repairCost: '$50,000'
    },
    {
        text: 'Три веселых кота',
        image: 'https://s1.stc.all.kpcdn.net/putevoditel/projectid_103889/images/tild3463-3139-4630-b563-646166616434__20180225_gaf_uw8_101.jpg',
        projectTitle: 'три веселых кота',
        description: 'Он, она и Васька.',
        area: '95 m2',
        repairTime: '4 months',
        repairCost: '$35,000'
    }
];

const sliderImage = document.querySelector('.slider-main-image');
const projectTypeElement = document.querySelector('.project-type');
const projectTitleElement = document.querySelector('.project-title');
const projectDescriptionElement = document.querySelector('.project-description');
const apartmentAreaElement = document.querySelector('.detail-value[data-type="area"]');
const repairTimeElement = document.querySelector('.detail-value[data-type="repair-time"]');
const repairCostElement = document.querySelector('.detail-value[data-type="repair-cost"]');

const prevArrow = document.querySelector('.prev-arrow');
const nextArrow = document.querySelector('.next-arrow');
const navLinks = document.querySelectorAll('.slider-nav-links .nav-link');
const dotsContainer = document.querySelector('.slider-dots');

let currentIndex = 0;

const setSlideContent = (index) => {
    const entity = entities[index];
    sliderImage.src = entity.image;
    projectTypeElement.textContent = entity.text;
    projectTitleElement.textContent = entity.projectTitle;
    projectDescriptionElement.textContent = entity.description;

    if (apartmentAreaElement) apartmentAreaElement.textContent = entity.area;
    if (repairTimeElement) repairTimeElement.textContent = entity.repairTime;
    if (repairCostElement) repairCostElement.textContent = entity.repairCost;

    navLinks.forEach((link, i) => {
        if (i === index) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });

    const dots = dotsContainer.querySelectorAll('.dot');
    dots.forEach((dot, i) => {
        if (i === index) {
            dot.classList.add('active');
        } else {
            dot.classList.remove('active');
        }
    });

    currentIndex = index;
};

const createDots = () => {
    dotsContainer.innerHTML = '';
    entities.forEach((_, index) => {
        const dot = document.createElement('div');
        dot.classList.add('dot');
        dot.dataset.dotIndex = index;
        dotsContainer.appendChild(dot);
    });
};

prevArrow.addEventListener('click', () => {
    currentIndex = (currentIndex - 1 + entities.length) % entities.length;
    setSlideContent(currentIndex);
});

nextArrow.addEventListener('click', () => {
    currentIndex = (currentIndex + 1) % entities.length;
    setSlideContent(currentIndex);
});

navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const slideIndex = parseInt(link.dataset.slideIndex, 10);
        if (!isNaN(slideIndex)) {
            setSlideContent(slideIndex);
        }
    });
});

dotsContainer.addEventListener('click', (e) => {
    if (e.target.classList.contains('dot')) {
        const dotIndex = parseInt(e.target.dataset.dotIndex, 10);
        if (!isNaN(dotIndex)) {
            setSlideContent(dotIndex);
        }
    }
});

document.addEventListener('DOMContentLoaded', () => {
    createDots();
    setSlideContent(currentIndex);
});
