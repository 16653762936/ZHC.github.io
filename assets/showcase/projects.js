(() => {
    const film = document.querySelector('#nexa-film');
    const video = film.querySelector('video');
    document.querySelector('#nexa button').addEventListener('click', event => {
        event.stopPropagation();
        film.showModal();
        video.play().catch(() => video.focus());
    });
    film.addEventListener('click', event => {
        if (event.target === film) film.close();
    });
    film.addEventListener('close', () => video.pause());

    const scene = document.querySelector('.town-scene');
    const tabs = scene.querySelectorAll('button');
    const shot = scene.querySelector('img');
    const link = scene.querySelector('a');
    tabs.forEach(tab => tab.addEventListener('click', () => {
        tabs.forEach(button => button.setAttribute('aria-pressed', String(button === tab)));
        shot.alt = tab.textContent;
        shot.src = link.href = 'assets/showcase/' + tab.dataset.file + '.png';
    }));
})();
