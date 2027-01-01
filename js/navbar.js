
'use strict';

// عناصر مودال
const hamburger = document.querySelector(
    '.section-navbarmobile-top-hamburger'
);

const modalMenu = document.querySelector('.modalmenu');
const modalBlur = document.querySelector('.modalmenu-blur');


// باز کردن مودال
function openModalMenu() {
    modalMenu.classList.add('active');

    // جلوگیری از اسکرول صفحه
    document.body.style.overflow = 'hidden';
}


// بستن مودال
function closeModalMenu() {
    modalMenu.classList.remove('active');

    // فعال کردن مجدد اسکرول صفحه
    document.body.style.overflow = '';
}


// کلیک روی همبرگر
hamburger.addEventListener('click', openModalMenu);


// کلیک روی فضای بلر
modalBlur.addEventListener('click', closeModalMenu);


// بستن با کلید Escape
document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && modalMenu.classList.contains('active')) {
        closeModalMenu();
    }
});