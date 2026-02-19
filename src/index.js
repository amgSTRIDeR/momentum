'strict'

//clock

const timeText = document.querySelector('.time');
const dateText = document.querySelector('.date');
let pageLanguage = 'en';

function showTime() {
    const date = new Date();
    const currentTime = date.toLocaleTimeString('en-US', { hourCycle: 'h23' });
    timeText.textContent = currentTime;
}

function showDate() {
    const date = new Date();
    let currentDate;

    if (pageLanguage === 'en') {
        currentDate = date.toLocaleDateString('en-US', { weekday: 'long', day: '2-digit', month: 'long' });
    } else {
        currentDate = date.toLocaleDateString('ru', { weekday: 'long', day: '2-digit', month: 'long' });
    }

    dateText.textContent = currentDate;
}

showTime();
showDate();
setInterval(showTime, 1000);
setInterval(showDate, 60000);

// settings
const settingsIcon = document.querySelector('.settings_icon');
const settings = document.querySelector('.settings');
const blocksIcon = document.querySelector('.blocks_icon');
const blocksList = document.querySelector('.blocks_list');
const blocksIconsArray = Array.from(document.querySelectorAll('.block_item_icon'));
const blocksArray = Array.from(document.querySelectorAll('.block_item'));
const blocksNamesArray = [['audio', 'аудио'], ['todo list', 'заметки'], ['weather', 'погода'], ['time', 'время'], ['date', 'дата'], ['greetings', 'приветствие'], ['quote', 'цитата']];
const todoButton = document.querySelector('.todo_button');
const todoArea = document.querySelector('.todo_area');
const apiSearch = document.querySelector('.api_search');

//todo

todoButton.addEventListener('click', () => {
    if (todoButton.classList.contains('active')) {
        todoArea.classList.add('hide');
        todoButton.classList.remove('active');
    } else {
        todoArea.classList.remove('hide');
        todoButton.classList.add('active');
    }
})

settingsIcon.addEventListener('click', () => {
    if (settings.classList.contains('hide')) {
        settings.classList.remove('hide');
        settingsIcon.classList.add('active');
        settingsIcon.classList.add('active_button');
    } else {
        settings.classList.add('hide');
        settingsIcon.classList.remove('active');
        settingsIcon.classList.remove('active_button');
    }
});

blocksIcon.addEventListener('click', () => {
    if (blocksList.classList.contains('hide')) {
        blocksList.classList.remove('hide');
        blocksIcon.classList.add('active');
        blocksIcon.classList.add('active_button');
    } else {
        blocksList.classList.add('hide');
        blocksIcon.classList.remove('active');
        blocksIcon.classList.remove('active_button');
    }
});

blocksIconsArray.forEach((e, i) => {
    e.addEventListener('click', () => {
        if (e.classList.contains('active')) {
            e.classList.remove('active');
            blocksArray[i].classList.remove('hide');
        } else {
            e.classList.add('active');
            blocksArray[i].classList.add('hide');
        }
    })
})

//language
const languageButton = document.querySelector('.language_icon');


languageButton.addEventListener('click', () => {
    if (languageButton.classList.contains('ru_icon')) {
        languageButton.classList.remove('ru_icon');
        languageButton.classList.add('en_icon');
        nameElement.setAttribute('placeholder', '[Enter name]');
        pageLanguage = 'en';

        if (cityInput.value === 'Минск') {
            cityInput.value = 'Minsk';
        }

        blocksIconsArray.forEach((e, i) => {
            e.innerHTML = `<a href="#">${blocksNamesArray[i][0]}</a>`;
        });

        todoButton.textContent = 'todo';
    } else {
        languageButton.classList.remove('en_icon');
        languageButton.classList.add('ru_icon');
        nameElement.setAttribute('placeholder', '[Введите имя]');
        pageLanguage = 'ru';

        if (cityInput.value === 'Minsk') {
            cityInput.value = 'Минск';
        }

        blocksIconsArray.forEach((e, i) => {
            e.innerHTML = `<a href="#">${blocksNamesArray[i][1]}</a>`;
        });

        todoButton.textContent = 'заметки'
    };

    getTimeOfDay();
    getWeather(cityInput.value);
    showDate();
    greetings.textContent = greetingsText;
    getQuotes();
})

//api

const apiIconElement = document.querySelector('.api_icon');

apiIconElement.addEventListener('click', () => {
    if (apiIconElement.classList.contains('git_icon')) {
        apiIconElement.classList.remove('git_icon');
        apiIconElement.classList.add('unsplash_icon');
        apiSearch.classList.remove('hide');
        currentApi = 'unsplash';
    } else if (apiIconElement.classList.contains('unsplash_icon')) {
        apiIconElement.classList.remove('unsplash_icon');
        apiIconElement.classList.add('flickr_icon');
        apiSearch.classList.remove('hide');
        currentApi = 'flickr';
    } else if (apiIconElement.classList.contains('flickr_icon')) {
        apiIconElement.classList.remove('flickr_icon');
        apiIconElement.classList.add('git_icon');
        apiSearch.classList.add('hide');
        currentApi = 'git';
    }
    setBg();
});



//greetings 
const greetings = document.querySelector('.greetings');
let greetingsText;
let nameElement = document.querySelector('.name_input');
let timeOfDay;

function getTimeOfDay() {
    const date = new Date();
    const hours = date.getHours();

    switch (Math.floor(hours / 6)) {
        case (0):
            timeOfDay = 'night';
            if (pageLanguage === 'en') {
                greetingsText = 'Good night';
            } else {
                greetingsText = 'Доброй ночи';
            }
            break;

        case (1):
            timeOfDay = 'morning';
            if (pageLanguage === 'en') {
                greetingsText = 'Good morning';
            } else {
                greetingsText = 'Доброе утро';
            }
            break;

        case (2):
            timeOfDay = 'afternoon';
            if (pageLanguage === 'en') {
                greetingsText = 'Good afternoon';
            } else {
                greetingsText = 'Добрый день';
            }
            break;

        case (3):
            timeOfDay = 'evening';
            if (pageLanguage === 'en') {
                greetingsText = 'Good evening';
            } else {
                greetingsText = 'Добрый вечер';
            }
            break;

        default:
            timeOfDay = 'morning';
    }

    if (!apiSearch.textContent) {
        apiSearch.setAttribute('placeholder', timeOfDay);
    }
}

function showGreetings() {
    const date = new Date();
    const hours = date.getHours();
    greetings.textContent = greetingsText;
    setTimeout(showGreetings, 1000);
}

function setLocalStorage() {
    localStorage.setItem('name', nameElement.value);
    //for weather
    localStorage.setItem('city', cityInput.value);
    //for api
    localStorage.setItem('api', apiIconElement.classList.value);
    localStorage.setItem('apiTag', apiSearch.value);
    localStorage.setItem('apiSearchClass', apiSearch.classList.value);
    localStorage.setItem('currentApi', currentApi);

    //for todo
    localStorage.setItem('todoText', todoArea.value);
    localStorage.setItem('todoButtonClass', todoButton.classList.value);
    localStorage.setItem('todoAreaClass', todoArea.classList.value);
    //for settings
    localStorage.setItem('blocksIcon', blocksIcon.classList.value);
    localStorage.setItem('blocksList', blocksList.classList.value);
    localStorage.setItem('settings', settings.classList.value);
    localStorage.setItem('settingsIcon', settingsIcon.classList.value);

    blocksArray.forEach((e, i) => {
        localStorage.setItem(('block№' + i), e.classList.value);
    })

    blocksIconsArray.forEach((e, i) => {
        localStorage.setItem(('blockIcon№' + i), e.classList.value);
    })
}

function getLocalStorage() {

    if (localStorage.getItem('name')) {
        nameElement.value = localStorage.getItem('name');
    }
    //for weather<__________________________________________//
    if (!localStorage.getItem('city') || localStorage.getItem('city') === errorMessage) {
        cityInput.value = 'Minsk';
    } else if (localStorage.getItem('city')) {
        cityInput.value = localStorage.getItem('city');
    }

    if (localStorage.getItem('apiTag')) {
        apiSearch.value = localStorage.getItem('apiTag');
    }

    if (localStorage.getItem('api')) {
        apiIconElement.classList.value = localStorage.getItem('api');
    }

    if (localStorage.getItem('todoText')) {
        todoArea.value = localStorage.getItem('todoText');
    }

    if (localStorage.getItem('currentApi')) {
        currentApi = localStorage.getItem('currentApi');
    }

    if (localStorage.getItem('todoAreaClass')) {
        todoArea.classList.value = localStorage.getItem('todoAreaClass');
    }

    if (localStorage.getItem('todoButtonClass')) {
        todoButton.classList.value = localStorage.getItem('todoButtonClass');
    }

    if (localStorage.getItem('settings')) {
        settings.classList.value = localStorage.getItem('settings');
    }

    if (localStorage.getItem('settingsIcon')) {
        settingsIcon.classList.value = localStorage.getItem('settingsIcon');
    }

    if (localStorage.getItem('blocksIcon')) {
        blocksIcon.classList.value = localStorage.getItem('blocksIcon');
    }

    if (localStorage.getItem('blocksList')) {
        blocksList.classList.value = localStorage.getItem('blocksList');
    }

    if (localStorage.getItem('apiSearchClass')) {
        apiSearch.classList.value = localStorage.getItem('apiSearchClass');
    }

    blocksArray.forEach((e, i) => {
        if (localStorage.getItem(('block№' + i))) {
            e.classList.value = localStorage.getItem(('block№' + i));
        }
    })

    blocksIconsArray.forEach((e, i) => {
        if (localStorage.getItem(('blockIcon№' + i))) {
            e.classList.value = localStorage.getItem(('blockIcon№' + i));
        }
    })

    setBg();

    getWeather(cityInput.value);
    //_______________________________________________________>//
}

getTimeOfDay();
showGreetings();

// nameElement.addEventListener('blur', () => {nameElement = document.querySelector('.name_input')}) 

window.addEventListener('beforeunload', setLocalStorage)
window.addEventListener('load', getLocalStorage)

//slider

const bgImageElement = document.querySelector('.bgImage');
const arrowLeft = document.querySelector('.arrow_left')
const arrowRight = document.querySelector('.arrow_right')
let currentApi = 'git';
let number;
let stringNumber;

function getRandomNumber() {
    number = Math.ceil(Math.random() * 20);
}

function numberToString() {
    stringNumber = (number + '').padStart(2, '0');
}

function setBg() {
    numberToString();

    const img = new Image();
    let searchTag = timeOfDay;

    if (apiSearch.value) {
        searchTag = apiSearch.value;
    }

    if (currentApi === 'git') {
        img.src = `https://raw.githubusercontent.com/amgSTRIDeR/stage1-tasks/assets/images/${timeOfDay}/${stringNumber}.jpg`;
    } else if (currentApi === 'unsplash') {
        const UNSPLASH_ACCESS_KEY = '__UNSPLASH_ACCESS_KEY__';
        const url = `https://api.unsplash.com/photos/random?query=${searchTag}&orientation=landscape&client_id=${UNSPLASH_ACCESS_KEY}`;
        fetch(url)
            .then(res => res.json())
            .then(data => {
                img.src = data.urls.regular;
            });
    } else if (currentApi === 'flickr') {
        const FLICKR_API_KEY = '__FLICKR_API_KEY__';
        const url = `https://www.flickr.com/services/rest/?method=flickr.photos.search&api_key=${FLICKR_API_KEY}&tags=${searchTag}&extras=url_l&format=json&nojsoncallback=1`;
        fetch(url)
            .then(res => res.json())
            .then(data => {
                img.src = data.photos.photo[stringNumber].url_l;
            });
    }

    img.addEventListener('load', () => {
        bgImageElement.style.backgroundImage = `url(${img.src})`;
    });
}

function getSliderNext() {
    if (number === 20) {
        number = 1;
    } else {
        number++;
    }

    arrowRight.classList.add('arrow_right_active');

    setTimeout(() => {
        arrowRight.classList.remove('arrow_right_active');
    }, 300)

    setBg();
}

function getSliderPrevious() {
    if (number === 1) {
        number = 20;
    } else {
        number--;
    }

    arrowLeft.classList.add('arrow_left_active');

    setTimeout(() => {
        arrowLeft.classList.remove('arrow_left_active');
    }, 300)

    setBg();
}


getRandomNumber();
setBg();

arrowLeft.addEventListener('click', getSliderPrevious);
arrowRight.addEventListener('click', getSliderNext);

//_________________________________________________________________________________weather

const weatherIcon = document.querySelector('.weather_icon');
const weatherWind = document.querySelector('.weather_wind');
const weatherHumidity = document.querySelector('.weather_humidity');
const temperature = document.querySelector('.temperature');
const weatherDescription = document.querySelector('.weather_description');
const cityInput = document.querySelector('.city_input');
let errorMessage = 'Try another city';
let windText = 'Wind speed';
let humidityText = 'Humidity';

function setWeatherLanguage() {
    if (pageLanguage === 'en') {
        errorMessage = 'Try another city';
        windText = 'Wind speed';
        humidityText = 'Humidity';
    } else {
        errorMessage = 'Попробуйте другой город';
        windText = 'Скорость ветра';
        humidityText = 'Влажность';
    }
}

setWeatherLanguage();

async function getWeather(city) {
    setWeatherLanguage();
    try {
        const OPENWEATHER_API_KEY = '__OPENWEATHER_API_KEY__';
        const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&lang=${pageLanguage}&appid=${OPENWEATHER_API_KEY}&units=metric`;
        const res = await fetch(url);
        const data = await res.json();
        weatherIcon.className = 'weather_icon owf';
        weatherIcon.classList.add(`owf-${data.weather[0].id}`);
        temperature.textContent = `${Math.round(data.main.temp)}°C`;
        weatherDescription.textContent = data.weather[0].description;
        weatherWind.textContent = `${windText}: ${Math.round(data.wind.speed)} m/s`;
        weatherHumidity.textContent = `${humidityText}: ${data.main.humidity}%`;
    }
    catch {
        cityInput.value = errorMessage;
        temperature.textContent = ``;
        weatherDescription.textContent = '';
        weatherWind.textContent = ``;
        weatherHumidity.textContent = ``;
    }
}


//____________________________________________________________________________________quotes

const text = document.querySelector('.text');
const author = document.querySelector('.author');
const quotesButton = document.querySelector('.quotes_randomizer');
let quoteNumber;
let randomNumber;

async function getQuotes() {
    const quotes = 'data.json';
    const res = await fetch(quotes);
    const data = await res.json();

    while (randomNumber === quoteNumber) {
        randomNumber = Math.floor(Math.random() * data.length);
    }

    quoteNumber = randomNumber;

    if (pageLanguage === 'ru') {
        text.textContent = `"${data[quoteNumber].text}"`;
        author.textContent = data[quoteNumber].author;
    } else {
        text.textContent = `"${data[quoteNumber].textEn}"`;
        author.textContent = data[quoteNumber].authorEn;
    }
}

getQuotes();

quotesButton.addEventListener('click', () => {
    getQuotes();

    quotesButton.classList.add('active_quote');
    setTimeout(() => {
        quotesButton.classList.remove('active_quote');
    }, 500);
});

document.addEventListener('click', (e) => {
    settingsIconWithinBoundaries = e.composedPath().includes(settingsIcon);
    settingsWithinBoundaries = e.composedPath().includes(settings);
    blocksListWithinBoundaries = e.composedPath().includes(blocksList);

    if (!settingsIconWithinBoundaries && !settingsWithinBoundaries && !blocksListWithinBoundaries) {
        if(blocksIcon.classList.contains('active')) {
            blocksIcon.classList.remove('active');
            blocksIcon.classList.remove('active_button');
            blocksList.classList.add('hide');
        } else {
            settingsIcon.classList.remove('active');
            settingsIcon.classList.remove('active_button');
            settings.classList.add('hide');
        }
    }
})

