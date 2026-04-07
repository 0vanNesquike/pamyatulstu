document.addEventListener('DOMContentLoaded', () => {
    const slider = document.getElementById('slider');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    
    const totalHeroes = 12;
    const cardsPerPage = 4;
    const totalPages = Math.ceil(totalHeroes / cardsPerPage);

    let currentPage = 0;

    function updateSlider() {
        const offset = -(currentPage * 100);
        slider.style.transform = `translateX(${offset}%)`;
    }

    function moveSlide(direction) {
        currentPage += direction;

        if (currentPage >= totalPages) {
            currentPage = 0;
        } else if (currentPage < 0) {
            currentPage = totalPages - 1;
        }

        updateSlider();
    }

    if (prevBtn) {
        prevBtn.addEventListener('click', () => moveSlide(-1));
    }

    if (nextBtn) {
        nextBtn.addEventListener('click', () => moveSlide(1));
    }

    updateSlider();

    const modal = document.getElementById('imageModal');
    const modalImg = document.getElementById('modalImage');
    const closeBtn = document.querySelector('.close');

    function openModal(imageSrc) {
        modal.style.display = 'block';
        modalImg.src = imageSrc;
    }

    document.querySelectorAll('.hero-card img').forEach(img => {
        img.addEventListener('click', function(e) {
            e.stopPropagation();
            openModal(this.src);
        });
    });

    const eventImg = document.querySelector('.event-img');
    if (eventImg) {
        eventImg.addEventListener('click', function(e) {
            e.stopPropagation();
            openModal(this.src);
        });
    }

    if (closeBtn) {
        closeBtn.addEventListener('click', () => {
            modal.style.display = 'none';
        });
    }

    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.style.display = 'none';
        }
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.style.display === 'block') {
            modal.style.display = 'none';
        }
    });
});