// Инициализация Swiper
const swiper = new Swiper('.works-swiper', {
    // Параметры слайдера
    loop: true,               // Бесконечная прокрутка
    spaceBetween: 30,         // Отступ между слайдами
    slidesPerView: 1,         // По умолчанию 1 слайд (мобилка)
    
    // Навигация (стрелочки)
    navigation: {
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev',
    },

    // Адаптивные точки (Breakpoints)
    breakpoints: {
        // Когда ширина экрана >= 640px
        640: {
            slidesPerView: 1,
        },
        // Когда ширина экрана >= 992px (Планшеты и ПК)
        992: {
            slidesPerView: 2, // Показываем 2 слайда
        }
    }
});