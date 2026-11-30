$(function () {
    const $overlay = $('#searchSliderOverlay');
    const $panel = $('#searchSliderPanel');
    const $headerInput = $('#headerSearchInput');
    const $sliderInput = $('#sliderSearchInput');
    const $resultsBox = $('#searchResultsPreview');

    const sampleProducts = [
        { name: 'EcoBazar Cold-Pressed Coconut Oil (500 ml)', price: '৳360.00' },
        { name: 'EcoBazar Sunflower Oil (1 L)', price: '৳320.00' },
        { name: 'EcoBazar Mustard Oil (1 L)', price: '৳320.00' },
        { name: 'Organic Sundarban Honey (500 g)', price: '৳550.00' },
        { name: 'Fresh Organic Spinach (500 g)', price: '৳65.00' }
    ];

    function renderResults(query) {
        const q = (query || '').trim().toLowerCase();
        const matches = q
            ? sampleProducts.filter(item => item.name.toLowerCase().includes(q))
            : sampleProducts.slice(0, 3);

        if (!matches.length) {
            $resultsBox.html('<p class="text-muted small mb-0">No matching products found.</p>');
            return;
        }

        const html = matches
            .map(
                item => `
                <a href="#" class="result-item">
                    <span>${item.name}</span>
                    <span class="result-price">${item.price}</span>
                </a>`
            )
            .join('');

        $resultsBox.html(html);
    }

    function openSearchSlider() {
        const initialQuery = $headerInput.val() || '';
        $sliderInput.val(initialQuery);
        renderResults(initialQuery);

        $overlay.addClass('active').attr('aria-hidden', 'false');
        $('body').css('overflow', 'hidden');

        setTimeout(function () {
            $sliderInput.trigger('focus');
        }, 250);
    }

    function closeSearchSlider() {
        $overlay.removeClass('active').attr('aria-hidden', 'true');
        $('body').css('overflow', '');
    }

    // Open slider when clicking Search button or mobile search icon
    $('.open-search-slider').on('click', function (e) {
        e.preventDefault();
        openSearchSlider();
    });

    // Open slider on header form submit (Enter key)
    $('#headerSearchForm').on('submit', function (e) {
        e.preventDefault();
        openSearchSlider();
    });

    // Close slider when clicking close button
    $('#closeSearchSlider').on('click', function () {
        closeSearchSlider();
    });

    // Close slider when clicking outside the slider panel
    $overlay.on('click', function (e) {
        if ($(e.target).closest($panel).length === 0) {
            closeSearchSlider();
        }
    });

    // Close slider on Escape key
    $(document).on('keydown', function (e) {
        if (e.key === 'Escape' && $overlay.hasClass('active')) {
            closeSearchSlider();
        }
    });

    // Live filter inside the slider
    $sliderInput.on('input', function () {
        renderResults($(this).val());
    });

    // Prevent page reload on slider search form submit
    $('#sliderSearchForm').on('submit', function (e) {
        e.preventDefault();
        renderResults($sliderInput.val());
    });

    // Popular tag click
    $('.popular-searches .tag-btn').on('click', function () {
        const tagText = $(this).text().trim();
        $sliderInput.val(tagText).trigger('focus');
        renderResults(tagText);
    });

    // Light / Dark theme toggle
    $('#themeToggle').on('click', function () {
        $('body').toggleClass('dark-mode');
    });
});
