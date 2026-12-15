$(function () {
    function ViewActiveMenu() {
        const currentPage = window.location.pathname.split('/').pop() || 'index.html';
        $('nav a').each(function () {
            if ($(this).attr('href') === currentPage) $(this).addClass('active');
        });
    }

    function UpdateWorkStatus() {
        const hour = new Date().getHours();
        const status = $('.work-status');
        if (!status.length) return;
        const isOpen = hour >= 9 && hour < 20;
        status.text(isOpen ? 'Сейчас открыто' : 'Сейчас закрыто')
            .toggleClass('open', isOpen)
            .toggleClass('close', !isOpen);
    }

    ViewActiveMenu();
    UpdateWorkStatus();
    setInterval(UpdateWorkStatus, 60000);

    const $overlay = $('#overlay');
    const $openButton = $('#open-modal');
    const $closeButton = $('#close-modal');
    const $form = $('#modal-form');

    function openForm() {
        $overlay.addClass('active').attr('aria-hidden', 'false');
        $('#modal-email').trigger('focus');
        $('body').addClass('modal-open');
    }
    function closeForm() {
        $overlay.removeClass('active').attr('aria-hidden', 'true');
        $('body').removeClass('modal-open');
    }
    $openButton.on('click', openForm);
    $closeButton.on('click', closeForm);
    $overlay.on('click', function (event) {
        if (event.target === this) closeForm();
    });
    $form.on('click', function (event) { event.stopPropagation(); });
    $(document).on('keydown', function (event) {
        if (event.key === 'Escape') closeForm();
    });

    const slides = document.querySelector('.slides');
    const slideCount = document.querySelectorAll('.slide').length;
    const prevButton = document.querySelector('.prev');
    const nextButton = document.querySelector('.next');
    if (slides && slideCount > 0) {
        let currentIndex = 0;
        function goToSlide(index) {
            currentIndex = (index + slideCount) % slideCount;
            slides.style.transform = `translateX(${-currentIndex * 100}%)`;
        }
        if (prevButton) prevButton.addEventListener('click', () => goToSlide(currentIndex - 1));
        if (nextButton) nextButton.addEventListener('click', () => goToSlide(currentIndex + 1));
        goToSlide(0);
    }

    
    $('#catalog-slides1').on('click', function() {
        window.location.href = '/catalog.html';
    });

    $('#catalog-slides2').on('click', function() {
        window.location.href = '/catalog.html';
    });

    $('#catalog-slides3').on('click', function() {
        window.location.href = '/catalog.html';
    });


    const layoutButtons = document.querySelectorAll('.layout-button[data-layout]');
    const productsList = document.querySelector('.products');
    if (layoutButtons.length && productsList) {
        function setCatalogLayout(layout) {
            const isList = layout === 'table';
            productsList.classList.toggle('list-view', isList);
            productsList.classList.toggle('grid-view', !isList);
            layoutButtons.forEach((button) => {
                const active = button.dataset.layout === layout;
                button.classList.toggle('active', active);
                button.setAttribute('aria-pressed', active ? 'true' : 'false');
            });
        }
        layoutButtons.forEach((button) => {
            button.addEventListener('click', () => setCatalogLayout(button.dataset.layout));
        });
        setCatalogLayout('grid');
    }

});
