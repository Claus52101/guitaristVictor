document.addEventListener('DOMContentLoaded', () => {

    // ========================================
    // 1. НАХОДИМ ЭЛЕМЕНТЫ
    // ========================================

    const cardsBox = document.querySelector(
        '.second-section__cards-box'
    );

    if (!cardsBox) return;

    const cards = Array.from(
        cardsBox.querySelectorAll('.second-section__cards-item')
    );

    if (cards.length < 2) return;


    // ========================================
    // 2. НАСТРОЙКИ
    // ========================================

    const mobile = window.matchMedia('(max-width: 575px)');

    let currentSlide = 0;
    let touchStartX = 0;
    let touchEndX = 0;


    // ========================================
    // 3. СОЗДАЁМ ОКНО СЛАЙДЕРА
    // ========================================

    const viewport = document.createElement('div');

    viewport.classList.add('slider-viewport');

    cardsBox.parentNode.insertBefore(
        viewport,
        cardsBox
    );

    viewport.appendChild(cardsBox);


    // ========================================
    // 4. СОЗДАЁМ КНОПКИ
    // ========================================

    const controls = document.createElement('div');

    controls.classList.add('slider-controls');

    controls.innerHTML = `
        <button
            class="slider-prev"
            type="button"
            aria-label="Предыдущая карточка"
        >
            &#10094;
        </button>

        <button
            class="slider-next"
            type="button"
            aria-label="Следующая карточка"
        >
            &#10095;
        </button>
    `;

    viewport.after(controls);

    const prevButton = controls.querySelector('.slider-prev');
    const nextButton = controls.querySelector('.slider-next');


    // ========================================
    // 5. ДОБАВЛЯЕМ СТИЛИ СЛАЙДЕРА
    // ========================================

    const sliderStyles = document.createElement('style');

    sliderStyles.textContent = `

        .slider-viewport {
            width: 100%;
        }

        @media (max-width: 575px) {

            .slider-viewport {
                width: 100%;
                overflow: hidden;
            }

            .second-section__cards-box {
                display: flex;
                flex-wrap: nowrap;
                transition: transform 0.4s ease;
                will-change: transform;
            }

            .second-section__cards-item {
                flex-shrink: 0;
            }

            .slider-controls {
                display: flex;
                justify-content: center;
                align-items: center;
                gap: 25px;
                margin: 20px 0;
            }

            .slider-controls button {
                display: flex;
                justify-content: center;
                align-items: center;

                width: 40px;
                height: 40px;

                border: none;
                border-radius: 50%;

                background: rgba(64, 31, 211, 0.35);
                color: #ffffff;

                font-size: 20px;
                cursor: pointer;

                transition: opacity 0.2s ease;
            }

            .slider-controls button:disabled {
                opacity: 0.35;
                cursor: default;
            }

        }

        @media (min-width: 576px) {

            .slider-controls {
                display: none;
            }

        }

    `;

    document.head.appendChild(sliderStyles);


    // ========================================
    // 6. РАССЧИТЫВАЕМ ПОЛОЖЕНИЕ КАРТОЧЕК
    // ========================================

    function getSlideOffset(index) {

        const firstCard = cards[0];
        const targetCard = cards[index];

        const firstPosition =
            firstCard.getBoundingClientRect().left;

        const targetPosition =
            targetCard.getBoundingClientRect().left;

        return targetPosition - firstPosition;
    }


    // ========================================
    // 7. ОБНОВЛЯЕМ СЛАЙДЕР
    // ========================================

    function updateSlider() {

        if (!mobile.matches) {

            cardsBox.style.transform = '';

            prevButton.disabled = true;
            nextButton.disabled = true;

            return;
        }

        const offset = getSlideOffset(currentSlide);

        cardsBox.style.transform =
            `translate3d(-${offset}px, 0, 0)`;

        prevButton.disabled = currentSlide === 0;

        nextButton.disabled =
            currentSlide === cards.length - 1;
    }


    // ========================================
    // 8. ПЕРЕКЛЮЧЕНИЕ ВПЕРЁД
    // ========================================

    nextButton.addEventListener('click', () => {

        if (currentSlide < cards.length - 1) {

            currentSlide++;

            updateSlider();
        }

    });


    // ========================================
    // 9. ПЕРЕКЛЮЧЕНИЕ НАЗАД
    // ========================================

    prevButton.addEventListener('click', () => {

        if (currentSlide > 0) {

            currentSlide--;

            updateSlider();
        }

    });


    // ========================================
    // 10. СВАЙП ВПЕРЁД И НАЗАД
    // ========================================

    viewport.addEventListener('touchstart', (event) => {

        if (!mobile.matches) return;

        touchStartX = event.touches[0].clientX;

    }, { passive: true });


    viewport.addEventListener('touchend', (event) => {

        if (!mobile.matches) return;

        touchEndX = event.changedTouches[0].clientX;

        const difference = touchStartX - touchEndX;

        // Игнорируем короткие касания

        if (Math.abs(difference) < 50) return;


        // Свайп влево

        if (
            difference > 0 &&
            currentSlide < cards.length - 1
        ) {

            currentSlide++;

        }


        // Свайп вправо

        if (
            difference < 0 &&
            currentSlide > 0
        ) {

            currentSlide--;

        }

        updateSlider();

    }, { passive: true });


    // ========================================
    // 11. ИЗМЕНЕНИЕ РАЗМЕРА ЭКРАНА
    // ========================================

    function handleResize() {

        if (!mobile.matches) {

            currentSlide = 0;

            cardsBox.style.transform = '';

        }

        updateSlider();
    }

    window.addEventListener('resize', handleResize);

    mobile.addEventListener('change', handleResize);


    // ========================================
    // 12. ЗАПУСК
    // ========================================

    updateSlider();

});
