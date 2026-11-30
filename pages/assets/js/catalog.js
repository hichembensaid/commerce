(function () {
    'use strict';

    var desktop = window.matchMedia('(min-width: 992px)');

    // Tri : recharge la page avec ?sort=… et revient à la page 1.
    document.querySelectorAll('[data-catalog-sort]').forEach(function (select) {
        function applySort() {
            var url = new URL(window.location.href);
            if (select.value) url.searchParams.set('sort', select.value);
            else url.searchParams.delete('sort');
            url.searchParams.delete('page');
            window.location.href = url.toString();
        }
        // nice-select déclenche « change » via jQuery : un écouteur natif ne le reçoit pas.
        if (window.jQuery) window.jQuery(select).on('change', applySort);
        else select.addEventListener('change', applySort);
    });

    var form = document.querySelector('[data-catalog-filters]');
    if (!form) return;

    var min = form.querySelector('[name="min"]');
    var max = form.querySelector('[name="max"]');

    function toggleSubs() {
        var selected = form.querySelector('input[name="cat"]:checked');
        var category = selected ? selected.value : '';
        form.querySelectorAll('[data-filter-subs]').forEach(function (group) {
            var open = group.dataset.filterSubs === category;
            group.hidden = !open;
            if (!open) {
                group.querySelectorAll('input[type="checkbox"]').forEach(function (input) { input.checked = false; });
            }
        });
    }

    function markPresets() {
        var from = min && min.value !== '' ? Number(min.value) : null;
        var to = max && max.value !== '' ? Number(max.value) : null;
        form.querySelectorAll('[data-price-preset]').forEach(function (chip) {
            var range = chip.dataset.pricePreset.split('-');
            var presetFrom = range[0] === '' || range[0] === '0' ? null : Number(range[0]);
            var presetTo = range[1] === '' ? null : Number(range[1]);
            chip.classList.toggle('is-active', presetFrom === from && presetTo === to);
        });
    }

    // Sur grand écran, chaque changement recharge la liste ; sur mobile, le bouton valide.
    function autoSubmit() {
        if (desktop.matches) form.requestSubmit();
    }

    form.addEventListener('change', function (event) {
        if (event.target.name === 'cat') toggleSubs();
        markPresets();
        autoSubmit();
    });

    form.querySelectorAll('[data-price-preset]').forEach(function (chip) {
        chip.addEventListener('click', function () {
            var range = chip.dataset.pricePreset.split('-');
            var already = chip.classList.contains('is-active');
            if (min) min.value = already || range[0] === '0' ? '' : range[0];
            if (max) max.value = already ? '' : range[1];
            markPresets();
            autoSubmit();
        });
    });

    form.addEventListener('submit', function (event) {
        if (min && max && min.value !== '' && max.value !== '' && Number(min.value) > Number(max.value)) {
            event.preventDefault();
            var message = form.querySelector('[data-commerce-status]');
            if (message) message.textContent = 'Le prix minimum ne peut pas dépasser le prix maximum.';
            return;
        }
        // Garde l'URL propre : on n'envoie pas les champs vides ou par défaut.
        form.querySelectorAll('input[name]').forEach(function (input) {
            var isDefault = (input.type === 'radio' || input.type === 'checkbox') ?
                (!input.checked || input.value === '' || (input.name === 'rating' && input.value === '0')) :
                (input.type !== 'hidden' && input.value === '');
            if (isDefault) input.disabled = true;
        });
    });

    // Retour arrière du navigateur : on réactive les champs désactivés à l'envoi.
    window.addEventListener('pageshow', function () {
        form.querySelectorAll('input[disabled]').forEach(function (input) { input.disabled = false; });
    });

    markPresets();
}());
