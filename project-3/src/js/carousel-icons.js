
document.addEventListener('DOMContentLoaded', () => {

    const iconsBox = document.querySelector(
        '.second-section__icons-box'
    );

    if (!iconsBox) return;

    // Берём только первые три иконки
    const icons = Array.from(
        iconsBox.querySelectorAll('.second-section__icons-item')
    ).slice(0, 3);

    if (icons.length < 2) return;

    const mobile = window.matchMedia('(max-width: 575px)');

    let currentIndex = 0;
    let timer = null;
    let touchStartX = 0;

    // Создаём окно слайдера
    const viewport = document.createElement('div');
    viewport.classList.add('icons-slider-viewport');

    iconsBox.parentNode.insertBefore(viewport, iconsBox);
    viewport.appendChild(iconsBox);

    // Создаём три точки
    const dots = document.createElement('div');
    dots.classList.add('icons-slider-dots');

    icons.forEach((icon, index) => {
        const dot = document.createElement('button');

        dot.type = 'button';
        dot.setAttribute('aria-label', `Иконка ${index + 1}`);

        dot.addEventListener('click', () => {
            currentIndex = index;
            updateSlider();
            restartTimer();
        });

        dots.appendChild(dot);
    });

    viewport.after(dots);

    const dotItems = Array.from(dots.children);

    // Стили слайдера
    const style = document.createElement('style');

    style.textContent = `
        @media (max-width: 575px) {

            .icons-slider-viewport {
                width: 100%;
                overflow: hidden;
            }

            .second-section__icons-box {
                display: flex;
                flex-wrap: nowrap;
                transition: transform 0.5s ease;
                will-change: transform;
            }

            .second-section__icons-item {
                flex-shrink: 0;
            }

            .icons-slider-dots {
                display: flex;
                justify-content: center;
                gap: 10px;
                margin-top: 15px;
            }

            .icons-slider-dots button {
                width: 8px;
                height: 8px;
                padding: 0;
                border: none;
                border-radius: 50%;
                background: #bdbdbd;
                cursor: pointer;
            }

            .icons-slider-dots button.active {
                background: #e58b32;
                transform: scale(1.3);
            }
        }

        @media (min-width: 576px) {
            .icons-slider-dots {
                display: none;
            }
        }
    `;

    document.head.appendChild(style);

    // Рассчитываем расстояние между иконками
    function getOffset(index) {
        return icons[index].getBoundingClientRect().left -
               icons[0].getBoundingClientRect().left;
    }

    // Обновляем положение слайдера
    function updateSlider() {

        if (!mobile.matches) {
            iconsBox.style.transform = '';
            return;
        }

        iconsBox.style.transform =
            `translate3d(-${getOffset(currentIndex)}px, 0, 0)`;

        dotItems.forEach((dot, index) => {
            dot.classList.toggle(
                'active',
                index === currentIndex
            );
        });
    }

    // Следующая иконка
    function nextSlide() {
        currentIndex = (currentIndex + 1) % icons.length;
        updateSlider();
    }

    // Предыдущая иконка
    function prevSlide() {
        currentIndex =
            (currentIndex - 1 + icons.length) % icons.length;

        updateSlider();
    }

    // Автоматическая прокрутка
    function startTimer() {
        stopTimer();

        if (mobile.matches) {
            timer = setInterval(nextSlide, 2000);
        }
    }

    function stopTimer() {
        if (timer !== null) {
            clearInterval(timer);
            timer = null;
        }
    }

    function restartTimer() {
        startTimer();
    }

    // Переключение свайпом
    viewport.addEventListener('touchstart', (event) => {
        if (!mobile.matches) return;

        touchStartX = event.touches[0].clientX;
    }, { passive: true });

    viewport.addEventListener('touchend', (event) => {
        if (!mobile.matches) return;

        const touchEndX = event.changedTouches[0].clientX;
        const difference = touchStartX - touchEndX;

        if (Math.abs(difference) < 50) return;

        if (difference > 0) {
            nextSlide();
        } else {
            prevSlide();
        }

        restartTimer();
    }, { passive: true });

    // Реакция на изменение размера экрана
    function handleResize() {
        if (!mobile.matches) {
            currentIndex = 0;
            stopTimer();
            iconsBox.style.transform = '';
        } else {
            updateSlider();
            startTimer();
        }
    }

    window.addEventListener('resize', handleResize);
    mobile.addEventListener('change', handleResize);

    // Запуск
    updateSlider();
    startTimer();

});
