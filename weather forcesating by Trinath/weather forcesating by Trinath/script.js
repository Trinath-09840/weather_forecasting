const container = document.querySelector('.container');
const search = document.querySelector('.search-box button');
const weatherBox = document.querySelector('.weather-box');
const weatherDetails = document.querySelector('.weather-details');
const error404 = document.querySelector('.not-found');
const cityHide = document.querySelector('.city-hide');

search.addEventListener('click', () => {

    const APIkey = 'e4b39e70ba8a4e86dbb220cc97fd8ff7';  
    const city = document.querySelector('.search-box input').value;

    if (city == '') return;

    // Correct URL template literals and append the correct query parameters
    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${APIkey}`)
        .then(response => response.json())
        .then(json => {

            if (json.code == '404') { // Fixed the comparison to check for string '404'
                cityHide.textContent = city;
                container.style.height = '400px';
                weatherBox.classList.remove('active');
                weatherDetails.classList.remove('active');
                error404.classList.add('active');
                return;
            }

            // If successful, show weather details
            container.style.height = '555px';
            weatherBox.classList.add('active');
            weatherDetails.classList.add('active');
            error404.classList.remove('active');

            const image = document.querySelector('.weather-box img');
            const temperature = document.querySelector('.weather-box .temperature');
            const description = document.querySelector('.weather-box .description');
            const humidity = document.querySelector('.weather-details .humidity span');
            const wind = document.querySelector('.weather-details .wind span');

            if (cityHide.textContent == city) {
                return;
  
            }
             else {
                cityHide.textContent = city

                container.style.height = '555px';
            weatherBox.classList.add('active');
            weatherDetails.classList.add('active');
            error404.classList.remove('active');

                
            }

            // Switch based on weather type and set appropriate image
            switch (json.weather[0].main) {
                case 'Clear':
                    image.src = 'clear.png';
                    break;
                case 'Rain':
                    image.src = 'rain.png';
                    break;
                case 'Snow':
                    image.src = 'snow.png';
                    break;    
                case 'Clouds':
                    image.src = 'cloud.png';
                    break;
                case 'Mist':
                    image.src = 'mist.png';
                    break;
                case 'Haze':
                    image.src = 'haze.png';
                    break;
                default:
                    image.src = 'cloud.png';
                    break;
            }

            // Correct template literals and assignment of data
            temperature.innerHTML = `${parseInt(json.main.temp)}<span>°C</span>`;
            description.innerHTML = `${json.weather[0].description}`;
            humidity.innerHTML = `${json.main.humidity}%`;
            wind.innerHTML = `${parseInt(json.wind.speed)} km/h`;
        })
        .catch(err => {
            console.error('Error fetching weather data:', err);
        });
});
