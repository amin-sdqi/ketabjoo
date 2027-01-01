
'use strict';


// اسکرول نوبار
const navbar = document.querySelector('#navbar');

if (navbar) {
    let lastScrollY = window.scrollY;
    let scrollUpStart = null;

    const hideThreshold = window.innerHeight / 2;
    const showThreshold = window.innerHeight / 3;

    window.addEventListener('scroll', () => {
        const currentScrollY = window.scrollY;
        const isScrollingDown = currentScrollY > lastScrollY;
        const isScrollingUp = currentScrollY < lastScrollY;

        // اسکرول به پایین
        if (isScrollingDown) {
            scrollUpStart = null;

            if (currentScrollY >= hideThreshold) {
                navbar.classList.add('navbar-scrolled');
            }
        }

        // اسکرول به بالا
        if (isScrollingUp) {
            if (scrollUpStart === null) {
                scrollUpStart = currentScrollY;
            }

            if (scrollUpStart - currentScrollY >= showThreshold) {
                navbar.classList.remove('navbar-scrolled');
                scrollUpStart = null;
            }
        }

        lastScrollY = currentScrollY;
    }, { passive: true });
}


/////////////////
///////////////////
// اسلایدر هیرو



// const slider = document.querySelector('.section-hero-banner-slider');
// const slides = document.querySelectorAll('.section-hero-banner-slider-slide');
// const dots = document.querySelectorAll('.section-hero-banner-dots-dot');

// const nextBtn = document.querySelector('.section-hero-banner-next');
// const prevBtn = document.querySelector('.section-hero-banner-prev');

// let slideIndex = 0;
// let autoplayTimer;

// const slideDuration = 6000;

// // تشخیص اسلاید فعال از روی TranslateX

// // فعال کردن دات مورد نظر
// function updateActiveDot() {
//     dots.forEach((dot, index) => {
//         dot.classList.toggle('active', index === slideIndex);
//     });
// }

// // حرکت به اسلاید موردنظر
// function goToSlide(index) {

//     clearTimeout(autoplayTimer);

//     slideIndex = (index + slides.length) % slides.length;

//     updateActiveDot();

//     const translateValue = (slideIndex * 100) / slides.length;

//     slider.style.transform = `translateX(${translateValue}%)`;

// }

// // اسلاید بعدی
// function nextSlide() {
//     goToSlide(slideIndex + 1);
// }

// // اسلاید قبلی
// function prevSlide() {
//     goToSlide(slideIndex - 1);
// }

// // اجرای خودکار
// function startAutoplay() {

//     clearTimeout(autoplayTimer);

//     autoplayTimer = setTimeout(() => {
//         nextSlide();
//     }, slideDuration);
// }

// // بعد از پایان حرکت، دات‌ها به‌روز شوند
// slider.addEventListener('transitionend', () => {
//     startAutoplay();
// });

// // دکمه بعدی
// nextBtn.addEventListener('click', prevSlide);

// // دکمه قبلی
// prevBtn.addEventListener('click', nextSlide);

// // کلیک روی دات‌ها
// dots.forEach((dot, index) => {

//     dot.addEventListener('click', () => {
//         goToSlide(index);
//     });

// });

// // شروع اسلایدر
// goToSlide(0);
// updateActiveDot();
// startAutoplay();


////////////////////////
///////////////////////
//اسلایدر زیرهیرو



const bookdivs = document.querySelector('.section-herobottom-bookdivs');
const controllers = document.querySelector('.section-herobottom-controllers');

const heroBottomNextBtn = document.querySelector('#herobottom-next');
const heroBottomPrevBtn = document.querySelector('#herobottom-prev');

if (bookdivs && controllers) {

    function checkOverflow() {

        const hasOverflow = bookdivs.scrollWidth > bookdivs.clientWidth + 1;

        controllers.classList.toggle('show', hasOverflow);
    }

    // بررسی اولیه
    checkOverflow();

    // بررسی تغییر اندازه
    const resizeObserver = new ResizeObserver(checkOverflow);
    resizeObserver.observe(bookdivs);

    // بررسی تغییر اندازه پنجره
    window.addEventListener('resize', checkOverflow);

    // حرکت به سمت چپ
    heroBottomPrevBtn?.addEventListener('click', () => {

        bookdivs.scrollBy({
            left: -bookdivs.clientWidth,
            behavior: 'smooth'
        });

    });

    // حرکت به سمت راست
    heroBottomNextBtn?.addEventListener('click', () => {

        bookdivs.scrollBy({
            left: bookdivs.clientWidth,
            behavior: 'smooth'
        });

    });

}


////////////
// اسلایدر جدیدترین کتاب ها
///////////////////

const newestSlider = document.getElementById('newest-slides');
const newestNextBtn = document.getElementById('newest-next');
const newestPrevBtn = document.getElementById('newest-prev');

if (newestSlider && newestPrevBtn && newestNextBtn) {

  const scrollAmountGenres = newestSlider.offsetWidth / 3;

  // دکمه بعدی
  newestNextBtn.addEventListener('click', () => {
    newestSlider.scrollBy({
      left: scrollAmountGenres,
      behavior: 'smooth'
    });
  });

  // دکمه قبلی
  newestPrevBtn.addEventListener('click', () => {
    newestSlider.scrollBy({
      left: -scrollAmountGenres,
      behavior: 'smooth'
    });
  });

} else {
  console.warn('یکی از المان‌های اسلایدر ژانر پیدا نشد!');
}










////////////
// اسلایدر تخفیف ها
///////////////////

const offSlider = document.getElementById('off-slides');
const offNextBtn = document.getElementById('off-next');
const offPrevBtn = document.getElementById('off-prev');

if (offSlider && offPrevBtn && offNextBtn) {

  const scrollAmountGenres = offSlider.offsetWidth / 3;

  // دکمه بعدی
  offNextBtn.addEventListener('click', () => {
    offSlider.scrollBy({
      left: scrollAmountGenres,
      behavior: 'smooth'
    });
  });

  // دکمه قبلی
  offPrevBtn.addEventListener('click', () => {
    offSlider.scrollBy({
      left: -scrollAmountGenres,
      behavior: 'smooth'
    });
  });

} else {
  console.warn('یکی از المان‌های اسلایدر ژانر پیدا نشد!');
}











////////////////////////////////////
/// genres slider controls (راست به چپ)
////////////////////////////////////

const genresSlider = document.querySelector('.section-newest-all-genreslider-genres');
const genresNextBtn = document.getElementById('genres-next');
const genresPrevBtn = document.getElementById('genres-prev');

if (genresSlider && genresPrevBtn && genresNextBtn) {

  const scrollAmountGenres = genresSlider.offsetWidth / 3;

  // دکمه بعدی
  genresNextBtn.addEventListener('click', () => {
    genresSlider.scrollBy({
      left: scrollAmountGenres,
      behavior: 'smooth'
    });
  });

  // دکمه قبلی
  genresPrevBtn.addEventListener('click', () => {
    genresSlider.scrollBy({
      left: -scrollAmountGenres,
      behavior: 'smooth'
    });
  });

} else {
  console.warn('یکی از المان‌های اسلایدر ژانر پیدا نشد!');
}

