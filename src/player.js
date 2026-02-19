import playList from './playList.js';
const audio = document.querySelector('.audio');
const playListContainer = document.querySelector('.play_list');
const prevElement = document.querySelector('.prev');
const playPauseElement = document.querySelector('.play_pause');
const nextElement = document.querySelector('.next');
const playPausePath = document.querySelector('.play_pause_path');
const playPath = 'M32 0c-17.673 0-32 14.327-32 32s14.327 32 32 32 32-14.327 32-32-14.327-32-32-32zM32 58c-14.359 0-26-11.641-26-26s11.641-26 26-26 26 11.641 26 26-11.641 26-26 26zM24 18l24 14-24 14z';
const pausePath = 'M32 0c-17.673 0-32 14.327-32 32s14.327 32 32 32 32-14.327 32-32-14.327-32-32-32zM32 58c-14.359 0-26-11.641-26-26s11.641-26 26-26 26 11.641 26 26-11.641 26-26 26zM20 20h8v24h-8zM36 20h8v24h-8z';
const currentTimeElement = document.querySelector('.current_time');
const audioDurationElement = document.querySelector('.duration');
const progressElement = document.querySelector('.progress');
const timelineElement = document.querySelector('.timeline');
const volumeArea = document.querySelector('.volume');
const volumeButtonElement = document.querySelector('.volume_button');
const volumeSliderElement = document.querySelector('.volume_slider');
const volumeLevelElement = document.querySelector('.volume_level');
const trackNameElement = document.querySelector('.track_name');
const languageButton = document.querySelector('.language_icon');

let isPlay = false;
let trackNumber = 0;
let currentTrackNumber;
let tracksElements;
let currentTime = 0;
let audioDuration = 0;
let previousVolumeLevel;

audio.volume = 0.5;
showVolumeLevel();

function playAudio() {
    addMarker();

    if (!audio.duration ||  currentTrackNumber !== trackNumber) {
        audio.src = playList[trackNumber].src;
    }

    currentTrackNumber = trackNumber;

    audio.play();
    isPlay = true;
    playPausePath.setAttribute('d', pausePath);
    trackButtonsArray[trackNumber].classList.add('pause_button');

    audio.addEventListener('loadeddata', () => {
        audioDuration = audio.duration;
        audioDurationElement.textContent = `${(Math.floor(audioDuration / 60) + '').padStart(2, '0')}:${(Math.floor(audioDuration % 60) + '').padStart(2, '0')}`;
    })
    if (languageButton.classList.contains('ru_icon')) {
        trackNameElement.textContent = playList[trackNumber].title;
    } else {
        trackNameElement.textContent = playList[trackNumber].titleEn;
    }
}

function stopAudio() {
    removePauseIcon()
    audio.pause();
    isPlay = false;
    playPausePath.setAttribute('d', playPath);
}


function audioBehaviour() {
    if (!isPlay) {
        playAudio();
    } else {
        stopAudio();
    }
}

for (let i = 0; i < playList.length; i++) {
    const li = document.createElement('li');
    const p = document.createElement('p');

    li.classList.add('play_list');
    li.classList.add('play_list_item');
    p.textContent = `${playList[i].titleEn} [${playList[i].duration}]`;

    const button = document.createElement('button');
    // button.classList.add(`track_button_${i}`);
    button.classList.add('track_button');
    button.classList.add('play_button');
    li.prepend(button);
    li.append(p);

    playListContainer.append(li);
}

languageButton.addEventListener('click', () => {
    const playListArray = Array.from(document.querySelectorAll('.play_list>p'));
    if (languageButton.classList.contains('ru_icon')) {
        playListArray.forEach((element, index) =>
            element.textContent = `${playList[index].title} [${playList[index].duration}]`);
        trackNameElement.textContent = playList[trackNumber].title;
    } else {
        playListArray.forEach((element, index) =>
            element.textContent = `${playList[index].titleEn} [${playList[index].duration}]`);
        trackNameElement.textContent = playList[trackNumber].titleEn;
    }
})

const trackButtonsArray = Array.from(document.querySelectorAll('.track_button'));
for (let i = 0; i < trackButtonsArray.length; i++) {
    trackButtonsArray[i].addEventListener('click', () => {
        if (trackNumber !== i) {
            removePauseIcon();
            trackNumber = i;
            playAudio();
        } else if (!isPlay) {
            playAudio();
        } else {
            stopAudio();
        }
    });
}

function addMarker() {
    tracksElements = Array.from(document.querySelectorAll('li.play_list'));
    removeMarker();
    tracksElements[trackNumber].classList.add('currentPlaying');
}

function removeMarker() {
    tracksElements = Array.from(document.querySelectorAll('li.play_list'));
    tracksElements.forEach(element => {
        element.classList.remove('currentPlaying');
    });
}

function nextTrack() {
    removePauseIcon()
    if (trackNumber === (playList.length - 1)) {
        trackNumber = 0;
    } else {
        trackNumber++;
    }
    audio.currentTime = 0;
    playAudio();
}

function prevTrack() {
    removePauseIcon()
    if (trackNumber === 0) {
        trackNumber = (playList.length - 1);
    } else {
        trackNumber--;
    }
    audio.currentTime = 0;
    playAudio();
}

function removePauseIcon() {
    trackButtonsArray[trackNumber].classList.remove('pause_button');
}

playPauseElement.addEventListener('click', audioBehaviour);

prevElement.addEventListener('click', prevTrack);

nextElement.addEventListener('click', nextTrack);

audio.addEventListener('ended', nextTrack);

window.addEventListener('keydown', (e) => {
    switch (e.key) {
        case ('ArrowLeft'):
            prevTrack();
            break;

        case ('ArrowRight'):
            nextTrack();
            break;

        case (' '):
            audioBehaviour();
            break;
    }
})

function audioProgress() {
    currentTime = audio.currentTime;

    currentTimeElement.textContent = `${(Math.floor(audio.currentTime / 60) + '').padStart(2, '0')}:${(Math.floor(audio.currentTime % 60) + '').padStart(2, '0')}`;

    let durationPercents = currentTime / (audioDuration / 100);

    if (durationPercents) {
        progressElement.setAttribute('style', `width: ${currentTime / (audioDuration / 100)}%;`);
    }
}

audioProgress();
setInterval(audioProgress, 200);


timelineElement.addEventListener('click', (e) => {
    const timelineWidth = window.getComputedStyle(timelineElement).width;
    const timeToSeek = e.offsetX / parseInt(timelineWidth) * audioDuration;
    audio.currentTime = timeToSeek;
})

timelineElement.addEventListener('wheel', event => {
    event.preventDefault();
    let currentWidth = parseInt(getComputedStyle(progressElement).width);
    let timelineWidth = parseInt(getComputedStyle(timelineElement).width);
    let currentPercentage = ((currentWidth / timelineWidth) * 100);

    if (event.deltaY < 0) {
        let currentTime;
        if (currentPercentage >= 98) {
            currentTime = 99;
            progressElement.setAttribute('style', `width: ${currentTime}%;`);
        } else {
            currentTime = currentPercentage + 2;
            progressElement.setAttribute('style', `width: ${currentTime}%;`);
        }
        audio.currentTime = currentTime;
    };

    if (event.deltaY > 0) {
        let currentTime;
        if (currentPercentage <= 2) {
            currentTime = 1;
            progressElement.setAttribute('style', `width: ${currentTime}%;`);
        } else {
            currentTime = currentPercentage - 2;
            progressElement.setAttribute('style', `width: ${currentTime}%;`);
        }
        audio.currentTime = currentTime;
    };
});

volumeSliderElement.addEventListener('click', (e) => {
    const volumelineWidth = window.getComputedStyle(volumeSliderElement).width;
    const volumeLevel = e.offsetX / parseInt(volumelineWidth);

    audio.volume = volumeLevel;

    showVolumeLevel();

    changeVolumeIcon();
});

volumeArea.addEventListener('wheel', event => {
    event.preventDefault();

    if (event.deltaY < 0) {
        if (audio.volume >= 0.90) {
            audio.volume = 0.99;
        } else {
            audio.volume += 0.05;
        }
    };

    if (event.deltaY > 0) {
        if (audio.volume <= 0.10) {
            audio.volume = 0;
        } else {
            audio.volume -= 0.05;
        }
    };

    volumeLevelElement.setAttribute('style', `width: ${audio.volume * 100}%;`);

    changeVolumeIcon();
});

function changeVolumeIcon() {
    volumeButtonElement.classList.remove('volume_high');
    volumeButtonElement.classList.remove('volume_medium');
    volumeButtonElement.classList.remove('volume_low');
    volumeButtonElement.classList.remove('volume_mute');

    if (audio.volume <= 0) {
        volumeButtonElement.classList.add('volume_mute');
    } else if (audio.volume < 0.3) {
        volumeButtonElement.classList.add('volume_low');
    } else if (audio.volume < 0.7) {
        volumeButtonElement.classList.add('volume_medium');
    } else {
        volumeButtonElement.classList.add('volume_high');
    }
}

volumeButtonElement.addEventListener('click', () => {
    if (audio.volume > 0) {
        previousVolumeLevel = audio.volume;
        audio.volume = 0;
        changeVolumeIcon();
    } else {
        audio.volume = previousVolumeLevel;
        changeVolumeIcon();
    }

    showVolumeLevel();
})

function showVolumeLevel() {
    volumeLevelElement.setAttribute('style', `width: ${audio.volume * 100}%;`);
}






