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