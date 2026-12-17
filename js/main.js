if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
            .then(reg => console.log('Service Worker registered', reg.scope))
            .catch(err => console.error('SW registration failed:', err));
    });
}

const btn = document.getElementById('btn');
let count = 0;
btn.addEventListener('click', () => {
    count++;
    btn.textContent = 'Нажатий: ' + count;
});