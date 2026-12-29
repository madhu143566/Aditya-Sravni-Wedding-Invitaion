
'use strict';


const weddingDetails = {
    groomName: 'Aditya Reddy',
    brideName: 'Sravani Reddy',
    groomParents: 'Sri Ramesh Reddy & Smt. Lakshmi',
    brideParents: 'Sri Srinivas Reddy & Smt. Padmavathi',
    weddingDate: 'Sunday, 14 February 2027',
    weddingTime: '10:30 AM onwards',
    receptionDate: 'Sunday, 14 February 2027',
    receptionTime: '6:30 PM onwards',
    venueName: 'MLR Convention Centre',
    venueAddress: '4th Cross Road, Kaveri Nagar,\nWhitefield, Bengaluru,\nKarnataka - 560048',
    mapLocation: 'MLR Convention Centre, Whitefield, Bengaluru, Karnataka, India',
    groomContactName: 'Ramesh Reddy',
    brideContactName: 'Srinivas Reddy',
    groomPhone: '9177354706',
    bridePhone: '9177354706',
    fixationDate: 'Sunday\n24 Jan 2027',
fixationTime: '11:00 AM onwards',

receptionDate: 'Saturday\n13 Feb 2027',
receptionTime: '7:00 PM onwards',

weddingDate: 'Sunday\n14 Feb 2027',
weddingTime: '10:30 AM – 11:00 AM',

weddingCountdown: '2027-02-14T10:30:00+05:30'
};

// ELEMENT REFERENCES

const $ = id => document.getElementById(id);

const music = $('backgroundMusic');
const musicButton = $('musicButton');

const reduced = matchMedia(
    '(prefers-reduced-motion: reduce)'
).matches;


// LOAD WEDDING DETAILS

for (const [key, value] of Object.entries(weddingDetails)) {
    if ($(key)) {
        $(key).textContent = value;
    }
}

$('closingNames').textContent =
    weddingDetails.groomName + ' & ' +
    weddingDetails.brideName;

$('receptionVenue').textContent =
    weddingDetails.venueName + ', ' +
    weddingDetails.venueAddress;

document.title =
    $('closingNames').textContent + ' | Wedding Invitation';


// CALL AND WHATSAPP

function configureContact(person, phone) {

    let number = String(phone).replace(/\D/g, '');

    if (number.length === 10) {
        number = '91' + number;
    }

    if (!/^91[6-9]\d{9}$/.test(number)) {
        console.warn('Invalid phone number');
        return;
    }

    $(person + 'PhoneDisplay').textContent =
        '+91 ' + number.slice(2);

    $(person + 'Call').href =
        'tel:+' + number;

    $(person + 'WhatsApp').href =
        'https://wa.me/' + number;
}

configureContact('groom', weddingDetails.groomPhone);
configureContact('bride', weddingDetails.bridePhone);


// GOOGLE MAPS

const locationQuery =
    encodeURIComponent(weddingDetails.mapLocation);

$('directionsLink').href =
    'https://www.google.com/maps/dir/?api=1&destination=' +
    locationQuery;

$('venueMap').src =
    'https://maps.google.com/maps?q=' +
    locationQuery +
    '&z=14&output=embed';


// BACKGROUND MUSIC

music.loop = true;
music.volume = 0.4;

function updateMusicButton() {

    const playing = !music.paused;

    musicButton.textContent = '♫';

    musicButton.classList.toggle('playing', playing);

    musicButton.setAttribute(
        'aria-pressed',
        String(playing)
    );

    musicButton.setAttribute(
        'aria-label',
        playing ? 'Pause music' : 'Play music'
    );

    musicButton.title =
        playing ? 'Pause music' : 'Play music';
}


// PLAY MUSIC

async function startMusic() {

    try {

        await music.play();

        console.log('Music started');

    } catch (error) {

        console.error('Music playback failed:', error);

    }

    updateMusicButton();
}


// MUSIC BUTTON CLICK

musicButton.onclick = async (event) => {

    event.preventDefault();
    event.stopPropagation();

    console.log('Music button clicked');

    if (music.paused) {

        await startMusic();

    } else {

        music.pause();

        console.log('Music paused');

    }

    updateMusicButton();
};


// MUSIC STATE LISTENERS

music.addEventListener('play', updateMusicButton);

music.addEventListener('pause', updateMusicButton);

music.addEventListener('error', () => {

    console.error('Audio source:', music.currentSrc);
    console.error('Audio error:', music.error);

});


// OPEN WEDDING INVITATION

$('openButton').onclick = () => {

    $('openButton').disabled = true;

    $('welcome').hidden = true;

    $('entrance').classList.add('opened');

    // Start the single background music file

    startMusic();

    musicButton.hidden = false;


    // FLOWER PETAL ANIMATION

    if (!reduced) {

        const timer = setInterval(() => {

            const p = document.createElement('span');

            p.className = 'petal';

            p.style.left =
                Math.random() * 100 + '%';

            $('flowers').append(p);

            setTimeout(() => p.remove(), 6100);

        }, 180);

        setTimeout(
            () => clearInterval(timer),
            12000
        );
    }


    // DISPLAY INVITATION AFTER DOORS OPEN

    setTimeout(() => {

        $('invitation').hidden = false;

        $('continueButton').hidden = false;

    }, reduced ? 0 : 3100);
};


// VIEW INVITATION BUTTON

$('continueButton').onclick = () => {

    $('invitation').scrollIntoView({

        behavior: reduced ? 'auto' : 'smooth'

    });
};


// SCROLL ANIMATIONS

if ('IntersectionObserver' in window && !reduced) {

    const observer = new IntersectionObserver(

        entries => entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add('reveal');

                observer.unobserve(entry.target);

            }

        }),

        {
            threshold: 0.05
        }
    );

    document.querySelectorAll('main section')
        .forEach(section => observer.observe(section));
}

// LIVE WEDDING COUNTDOWN

function updateCountdown() {

    const weddingTime = new Date(
        weddingDetails.weddingCountdown
    ).getTime();

    const now = Date.now();

    const remaining = weddingTime - now;

    if (remaining <= 0) {

        $('countdownRow').hidden = true;
        $('countdownMessage').hidden = false;

        return;
    }

    const totalSeconds = Math.ceil(
        remaining / 1000
    );

    const days = Math.floor(totalSeconds / 86400);

    const hours = Math.floor(
        (totalSeconds % 86400) / 3600
    );

    const minutes = Math.floor(
        (totalSeconds % 3600) / 60
    );

    const seconds = totalSeconds % 60;

    $('countdownDays').textContent =
        String(days).padStart(2, '0');

    $('countdownHours').textContent =
        String(hours).padStart(2, '0');

    $('countdownMinutes').textContent =
        String(minutes).padStart(2, '0');

    $('countdownSeconds').textContent =
        String(seconds).padStart(2, '0');
}

updateCountdown();

setInterval(updateCountdown, 1000);

// PHOTO GALLERY


// PHOTO GALLERY

(() => {

    const previewPhotos = [
        'gallery-preview-01-lotus.jpg',
        'gallery-preview-02-temple-laughter.jpg',
        'gallery-preview-03-rain-walk.jpg',
        'gallery-preview-04-temple-doorway.jpg',
        'gallery-preview-05-garden.jpg',
        'gallery-preview-06-temple-arches.jpg'
    ];

    const extraPhotos = [
        'gallery-01-temple-steps.jpg',
        'gallery-02-jasmine-flowers.jpg',
        'gallery-03-forehead-kiss.jpg',
        'gallery-04-rose-proposal.jpg',
        'gallery-05-traditional-pose.jpg',
        'gallery-06-temple-pond.jpg',
        'gallery-07-mandapam.jpg',
        'gallery-08-temple-wall.jpg',
        'gallery-09-bangle-moment.jpg',
        'gallery-10-gopuram.jpg'
    ];

    const preview = document.getElementById('galleryPreview');

    const extra = document.getElementById('galleryExtra');

    const expanded = document.getElementById('galleryExpanded');

    const toggle = document.getElementById('galleryToggle');

    if (!preview || !extra || !expanded || !toggle) {
        return;
    }

    // Create photographs

    function addPhotos(container, photos) {

        const fragment = document.createDocumentFragment();

        photos.forEach((fileName, index) => {

            const img = document.createElement('img');

            img.src = 'assets/images/' + fileName;

            img.alt = fileName
                .replace(/\.jpg$/, '')
                .replace(/^gallery-(preview-)?\d+-/, '')
                .replace(/-/g, ' ');

            img.loading = 'lazy';

            img.decoding = 'async';

            // Different animation delay for each image

            img.style.setProperty(
                '--photo-index',
                index
            );

            fragment.appendChild(img);

        });

        container.replaceChildren(fragment);
    }

    // Initially show six photos

    addPhotos(preview, previewPhotos);

    // Show more / Close gallery

    toggle.addEventListener('click', () => {

        if (expanded.hidden) {

            expanded.hidden = false;

            addPhotos(extra, extraPhotos);

            toggle.textContent = 'Close Gallery ↑';

            toggle.setAttribute('aria-expanded', 'true');

            expanded.scrollIntoView({
                behavior: matchMedia(
                    '(prefers-reduced-motion: reduce)'
                ).matches ? 'auto' : 'smooth',
                block: 'start'
            });

        } else {

            expanded.hidden = true;

            extra.replaceChildren();

            toggle.textContent = 'Show More Photos ↓';

            toggle.setAttribute('aria-expanded', 'false');

            toggle.scrollIntoView({
                behavior: matchMedia(
                    '(prefers-reduced-motion: reduce)'
                ).matches ? 'auto' : 'smooth',
                block: 'center'
            });

        }

    });

})();

