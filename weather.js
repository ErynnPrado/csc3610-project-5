// Grab all the things for all the things
const articles = document.querySelectorAll('article')
const cardTitles = document.querySelectorAll('.card-title')
const cardSubtitles = document.querySelectorAll('.card-subtitle')
const cardIcons = document.querySelectorAll('.card-icon')
const fin = document.querySelector('#forecast-status')
fin.remove()

// Function to find out weather pattern
const whatWeather = (code) => {
    if (code == 0 || code == 1) return {description: 'Clear', icon: 'sun'}
    else if (code == 2) return {description: 'Partly Cloudy', icon: 'cloud-sun'}
    else if (code == 3) return {description: 'Cloudy', icon: 'cloud'}
    else if (code == 45 || code == 48) return {description: 'Fog', icon: 'cloud-fog'}
    else if (code == 51 || code == 53 || code == 55) return {description: 'Light Rain', icon: 'cloud-drizzle'}
    else if (code == 61 || code == 63 || code == 80 || code == 81) return {description: 'Rain', icon: 'cloud-rain'}
    else if (code == 65 || code == 82) return {description: 'Heavy Rain', icon: 'cloud-rain-wind'}
    else if (code == 56 || code == 57 || code == 66 || code == 67) return {description: 'Icy Rain', icon: 'cloud-hail'}
    else if (code == 71 || code == 73 || code == 75 || code == 77 || code == 85 || code == 86) return {description: 'Snow', icon: 'cloud-snow'}
    else if (code == 95 || code == 96 || code == 99) return {description: 'Thunderstorm', icon: 'cloud-lightening'}
    else return {description: 'Unknown', icon: 'circle-help'}
}

// Function to find the day of the week
const whatDayWeek = (date) => {
    switch (date) {
        case '2026-12-06':
            return 'Sun, Dec 6'
        case '2026-12-07':
            return 'Mon, Dec 7'
        case '2026-12-08':
            return 'Tue, Dec 8'
        case '2026-12-09':
            return 'Wed, Dec 9'
        case '2026-12-10':
            return 'Thu, Dec 10'
        case '2026-12-11':
            return 'Fri, Dec 11'
        case '2026-12-12':
            return 'Sat, Dec 12'
        case '2026-12-13':
            return 'Sun, Dec 13'
        case '2026-12-14':
            return 'Mon, Dec 14'
        case '2026-12-15':
            return 'Tue, Dec 15'
        case '2026-12-16':
            return 'Wed, Dec 16'
        case '2026-12-17':
            return 'Thu, Dec 17'
        case '2026-12-18':
            return 'Fri, Dec 18'
        case '2026-12-19':
            return 'Sat, Dec 19'
        case '2026-12-20':
            return 'Sun, Dec 20'
    }
}

fetch("https://api.open-meteo.com/v1/forecast?latitude=28.04&longitude=-81.95&current=temperature_2m,weather_code&timezone=America%2FNew_York&temperature_unit=fahrenheit")
    .then(response => {return response.json()
    }).then(data => {
        console.log(data)
        const card = articles[0]
        card.setAttribute('data-location', 'Lakeland')

        const cardTitle = cardTitles[0]
        cardTitle.textContent = 'Lakeland'

        const subtitle = cardSubtitles[0]
        subtitle.textContent = `${whatWeather(data.current.weather_code).description} - ${data.current.temperature_2m}\u00b0F`

        const actuallywhatisi = document.createElement('i')
        actuallywhatisi.setAttribute('data-lucide', whatWeather(data.current.weather_code).icon)
        actuallywhatisi.classList.add('h-14', 'w-14')
        actuallywhatisi.setAttribute('aria-hidden', 'true')

        const lehSpan = cardIcons[0]
        lehSpan.replaceChildren(actuallywhatisi)

        // Render the static Lucide icon placeholders as SVGs.
        lucide.createIcons();

        articles[0].removeAttribute('hidden')
    })

fetch('https://api.open-meteo.com/v1/forecast?latitude=28.57&longitude=-81.74&current=temperature_2m,weather_code&timezone=America%2FNew_York&temperature_unit=fahrenheit')
    .then(response => {return response.json()
    }).then(data => {
        const card = articles[1]
        card.setAttribute('data-location', 'Minneola')

        const cardTitle = cardTitles[1]
        cardTitle.textContent = 'Minneola'

        const subtitle = cardSubtitles[1]
        subtitle.textContent = `${whatWeather(data.current.weather_code).description} - ${data.current.temperature_2m}\u00b0F`

        const actuallywhatisi = document.createElement('i')
        actuallywhatisi.setAttribute('data-lucide', whatWeather(data.current.weather_code).icon)
        actuallywhatisi.classList.add('h-14', 'w-14')
        actuallywhatisi.setAttribute('aria-hidden', 'true')

        const lehSpan = cardIcons[1]
        lehSpan.replaceChildren(actuallywhatisi)

        // Render the static Lucide icon placeholders as SVGs.
        lucide.createIcons();

        articles[1].removeAttribute('hidden')
    })

fetch('https://api.open-meteo.com/v1/forecast?latitude=39.05&longitude=-122.59&current=temperature_2m,weather_code&timezone=America%2FLos_Angeles&temperature_unit=fahrenheit')
    .then(response => {return response.json()
    }).then(data => {
        const card = articles[2]
        card.setAttribute('data-location', 'Spring Valley')

        const cardTitle = cardTitles[2]
        cardTitle.textContent = 'Spring Valley'

        const subtitle = cardSubtitles[2]
        subtitle.textContent = `${whatWeather(data.current.weather_code).description} - ${data.current.temperature_2m}\u00b0F`

        const actuallywhatisi = document.createElement('i')
        actuallywhatisi.setAttribute('data-lucide', whatWeather(data.current.weather_code).icon)
        actuallywhatisi.classList.add('h-14', 'w-14')
        actuallywhatisi.setAttribute('aria-hidden', 'true')

        const lehSpan = cardIcons[2]
        lehSpan.replaceChildren(actuallywhatisi)

        // Render the static Lucide icon placeholders as SVGs.
        lucide.createIcons();

        articles[2].removeAttribute('hidden')
    })

fetch('https://api.open-meteo.com/v1/forecast?latitude=31.76&longitude=-106.48&current=temperature_2m,weather_code&timezone=America%2FDenver&temperature_unit=fahrenheit')
    .then(response => {return response.json()
    }).then(data => {
        const card = articles[3]
        card.setAttribute('data-location', 'El Paso')

        const cardTitle = cardTitles[3]
        cardTitle.textContent = 'El Paso'

        const subtitle = cardSubtitles[3]
        subtitle.textContent = `${whatWeather(data.current.weather_code).description} - ${data.current.temperature_2m}\u00b0F`

        const actuallywhatisi = document.createElement('i')
        actuallywhatisi.setAttribute('data-lucide', whatWeather(data.current.weather_code).icon)
        actuallywhatisi.classList.add('h-14', 'w-14')
        actuallywhatisi.setAttribute('aria-hidden', 'true')

        const lehSpan = cardIcons[3]
        lehSpan.replaceChildren(actuallywhatisi)

        // Render the static Lucide icon placeholders as SVGs.
        lucide.createIcons();

        articles[3].removeAttribute('hidden')
    }
)

const forecastModal = document.querySelector("#weather-modal");

// Open the dialog when any card's "7-day forecast" button is clicked.
document.querySelectorAll(".card-link").forEach(button => {
    button.addEventListener("click", () => {
        const article = button.parentElement
        const cityName = article.firstElementChild.firstElementChild.textContent
        const modalTitle = document.querySelector('#modal-title')
        modalTitle.textContent = `Forecast for ${cityName}`
        // Load data into the modal here
        let cityCall = ''
        if (cityName == 'Lakeland') cityCall = 'https://api.open-meteo.com/v1/forecast?latitude=28.04&longitude=-81.95&daily=temperature_2m_max,temperature_2m_min,weather_code,wind_speed_10m_max&timezone=America%2FNew_York&wind_speed_unit=mph&temperature_unit=fahrenheit'
        else if (cityName == 'Minneola') cityCall = 'https://api.open-meteo.com/v1/forecast?latitude=28.57&longitude=-81.74&daily=temperature_2m_max,temperature_2m_min,weather_code,wind_speed_10m_max&timezone=America%2FNew_York&wind_speed_unit=mph&temperature_unit=fahrenheit'
        else if (cityName == 'Spring Valley') cityCall = 'https://api.open-meteo.com/v1/forecast?latitude=39.05&longitude=-122.59&daily=temperature_2m_max,temperature_2m_min,weather_code,wind_speed_10m_max&timezone=America%2FNew_York&wind_speed_unit=mph&temperature_unit=fahrenheit'
        else cityCall = 'https://api.open-meteo.com/v1/forecast?latitude=31.76&longitude=-106.48&daily=temperature_2m_max,temperature_2m_min,weather_code,wind_speed_10m_max&timezone=America%2FNew_York&wind_speed_unit=mph&temperature_unit=fahrenheit'

        const forecastList = document.querySelector('#forecast-list')
        forecastList.replaceChildren()

        fetch(cityCall).then(response => response.json()).then(data => {
            data.daily.time.forEach(day => {
                const index = data.daily.time.indexOf(day)

                const li = document.createElement('li')
                li.classList.add('py-2', 'flex', 'justify-between')
                forecastList.appendChild(li)
                
                const leftSide = document.createElement('div')
                leftSide.classList.add('left-side-div', 'flex', 'gap-2')
                li.appendChild(leftSide)
                
                const iconDiv = document.createElement('div')
                iconDiv.classList.add('icon-div', 'p-3', 'flex', 'items-center', 'justify-center', 'rounded-xl', 'bg-sky-50')
                leftSide.appendChild(iconDiv)

                const iconSpan = document.createElement('span')
                iconSpan.classList.add('icon-span', 'text-sky-700')
                iconDiv.appendChild(iconSpan)

                const iconI = document.createElement('i')
                iconI.setAttribute('data-lucide', whatWeather(data.daily.weather_code[index]).icon)
                iconI.classList.add('h-5', 'w-5')
                iconSpan.appendChild(iconI)

                // Render the static Lucide icon placeholders as SVGs.
                lucide.createIcons();

                const textBox = document.createElement('div')
                textBox.classList.add('day-desc-box', 'flex', 'flex-col')
                leftSide.appendChild(textBox)
                
                const tb1 = document.createElement('p')
                tb1.classList.add('day-of-week', 'font-bold')
                tb1.textContent = whatDayWeek(data.daily.time[index])
                textBox.appendChild(tb1)

                const tb2 = document.createElement('p')
                tb2.classList.add('desc', 'text-sm', 'text-neutral-500')
                tb2.textContent = `${whatWeather(data.daily.weather_code[index]).description} \u22c5 ${data.daily.wind_speed_10m_max[index]} mph wind`
                textBox.appendChild(tb2)

                const rightSide = document.createElement('div')
                rightSide.classList.add('flex', 'items-center')
                li.appendChild(rightSide)

                const tempHigh = document.createElement('p')
                tempHigh.classList.add('font-semibold', 'text-sm')
                tempHigh.textContent = `${data.daily.temperature_2m_max[index]}\u00b0`
                rightSide.appendChild(tempHigh)

                const tempLow = document.createElement('p')
                tempLow.classList.add('text-neutral-400', 'text-sm')
                tempLow.textContent = ` / ${data.daily.temperature_2m_min[index]}\u00b0F`
                rightSide.appendChild(tempLow)
            })
        })

        forecastModal.showModal();
    });
});

// The browser also lets users close a native dialog with Escape.
document.querySelector("#close-modal").addEventListener("click", () => {
    forecastModal.close();

});

// Close the dialog when the user clicks outside its box.
forecastModal.addEventListener("click", event => {
    const bounds = forecastModal.getBoundingClientRect();
    const outside = event.clientX < bounds.left || event.clientX > bounds.right ||
                    event.clientY < bounds.top || event.clientY > bounds.bottom;
    if (outside) forecastModal.close();
});
