document.addEventListener('DOMContentLoaded', function () {
    (function () {
        'use strict';

        const intStatus = document.getElementById('internetStatus');
        if (!intStatus) return;

        const backText = 'Your internet connection is back';
        const lostText = 'Oops! No internet connection.';
        const successColor = '#00b894';
        const failureColor = '#ea4c62';
        let hideTimeout;

        if (window.navigator.onLine) {
            intStatus.textContent = backText;
            intStatus.style.backgroundColor = successColor;
            intStatus.style.display = 'none';
        } else {
            intStatus.textContent = lostText;
            intStatus.style.backgroundColor = failureColor;
            intStatus.style.display = 'block';
        }

        window.addEventListener('online', function () {
            clearTimeout(hideTimeout);
            intStatus.textContent = backText;
            intStatus.style.backgroundColor = successColor;
            intStatus.style.display = 'block';

            hideTimeout = setTimeout(function () {
                intStatus.style.display = 'none';
            }, 5000);
        });

        window.addEventListener('offline', function () {
            clearTimeout(hideTimeout);
            intStatus.textContent = lostText;
            intStatus.style.backgroundColor = failureColor;
            intStatus.style.display = 'block';
        });

    })();
});