interface WeatherData {
  city: string;
  temperature: number;
  condition: 'Sunny' | 'Cloudy' | 'Rainy' | 'Snowy';
  humidity: number;
}

class WeatherService {
  private apiBase: string = "https://api.example.com/v1";

  async getWeather(city: string): Promise<WeatherData> {
    console.log(`--- Fetching weather for ${city} ---`);

    // Simulating an API delay
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          city: city,
          temperature: Math.floor(Math.random() * 30) + 1, // 1°C to 31°C
          condition: 'Sunny',
          humidity: 65,
        });
      }, 1000);
    });
  }

  displayWeather(data: WeatherData): void {
    const { city, temperature, condition, humidity } = data;
    console.log(`City: ${city}`);
    console.log(`Temp: ${temperature}°C`);
    console.log(`Status: ${condition}`);
    console.log(`Humidity: ${humidity}%`);
  }
}

const weather = new WeatherService();

weather.getWeather('San Francisco')
  .then(data => weather.displayWeather(data))
  .catch(err => console.error("Error fetching weather:", err));