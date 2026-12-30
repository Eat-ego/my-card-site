function toggleAbout() {
    const block = document.getElementById('about-me');
    block.classList.toggle('hidden');
    if (!block.classList.contains('hidden')) {
        block.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}

function toggleClub() {
    document.getElementById('club-more').classList.toggle('hidden');
}

function toggleYoga() {
    document.getElementById('yoga-more').classList.toggle('hidden');
}

function toggleBook() {
    document.getElementById('book-more').classList.toggle('hidden');
}

function toggleRunes() {
    document.getElementById('runes-more').classList.toggle('hidden');
}

function toggleMarathon() {
    document.getElementById('marathon-more').classList.toggle('hidden');
}

function toggleRasstanovki() {
    document.getElementById('rasstanovki-more').classList.toggle('hidden');
}

/* Автораскрытие раздела при переходе по якорю */
window.addEventListener('hashchange', function () {
    const map = {
        '#club': 'club-more',
        '#yoga': 'yoga-more',
        '#book': 'book-more',
        '#runes': 'runes-more',
        '#marathon': 'marathon-more',
        '#rasstanovki': 'rasstanovki-more'
    };
    const id = map[window.location.hash];
    if (id) {
        const block = document.getElementById(id);
        if (block && block.classList.contains('hidden')) {
            block.classList.remove('hidden');
        }
    }
});

/* Если страница открыта сразу с якорем — тоже раскрыть */
window.addEventListener('DOMContentLoaded', function () {
    const map = {
        '#club': 'club-more',
        '#yoga': 'yoga-more',
        '#book': 'book-more',
        '#runes': 'runes-more',
        '#marathon': 'marathon-more',
        '#rasstanovki': 'rasstanovki-more'
    };
    const id = map[window.location.hash];
    if (id) {
        const block = document.getElementById(id);
        if (block && block.classList.contains('hidden')) {
            block.classList.remove('hidden');
        }
    }
});

/* Показ кнопки "Наверх" */
window.addEventListener('scroll', function () {
    const btn = document.getElementById('toTop');
    if (window.scrollY > 400) {
        btn.classList.add('show');
    } else {
        btn.classList.remove('show');
    }
});