export interface WeatherData {
  name: string;
  dt: number
  main: {
    temp: number;
    humidity: number;
  };
  weather: {
    description: string;
    icon: string;
  }[];
  sys?:{
    country : string
  }

}
export interface MainWeatherProps {
  weather: WeatherData | null;

}


export interface NavbarProps {
  onSearch: (city: string) => void;
}

