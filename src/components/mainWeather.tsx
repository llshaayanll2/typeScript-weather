import { Box, Typography } from "@mui/material";
import type { MainWeatherProps } from "../types";
import SunnyIcon from "@mui/icons-material/Sunny";
import AcUnitIcon from "@mui/icons-material/AcUnit";
import CloudIcon from "@mui/icons-material/Cloud";
import LocationPinIcon from "@mui/icons-material/LocationPin";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";


const MainWeather = ({ weather }: MainWeatherProps) => {
  const TemperatureCelsius = weather?.main?.temp ?? null;
  const weatherDescription = weather?.weather?.[0]?.description;
  const cityName = weather?.name || "city not available";
  const countryName = weather?.sys?.country || "country not available";
  const timesTamp = weather?.dt ?? null;

  const currentDate = timesTamp
    ? new Date(timesTamp * 1000).toLocaleString("en-us", {
        weekday: "long",
        day: "numeric",
        month: "short",
      })
    : "Date not available";

  const renderTemperatureIcon = () => {
    if (TemperatureCelsius !== null && TemperatureCelsius > 23) {
      return (
        <SunnyIcon
          sx={{ fontSize: 100, marginLeft: "10px", color: "orange" }}
        />
      );
    } else if (TemperatureCelsius !== null && TemperatureCelsius < 10) {
      return (
        <AcUnitIcon sx={{ fontSize: 100, marginLeft: "10px", color: "blue" }} />
      );
    } else {
      return (
        <CloudIcon sx={{ fontSize: 100, marginLeft: "10px", color: "gray" }} />
      );
    }
  };

  return (
    <Box sx={{ display: "flex", px: 4, mt: 4, gap: 10,justifyContent:"center" }}>
      <Box
        sx={{ bgcolor: "#E1E9EE", p: 3, borderRadius: "12px", boxShadow: 4 }}
      >
        <Box sx={{ display: "flex", justifyContent: "space-between", gap: 8 }}>
          <Box sx={{ display: "flex", flexDirection: "column" }}>
            <Typography
              sx={{
                p: 1,
                bgcolor: "#AFBCC4",
                textAlign: "center",
                borderRadius: 6,
                gap: 1,
                display: "flex",
                pr: 6,
                alignItems: "center",
              }}
            >
              <LocationPinIcon />
              {cityName} {countryName}
            </Typography>
            <Typography sx={{ mt: 1 }}>{weatherDescription}</Typography>
            <Typography
              variant="h6"
              sx={{
                mt: 1,
                color: "#0D47A1",
                fontWeight: "500",
                alignItems: "center",
                display: "flex",
                gap: 1,
              }}
            >
              <CalendarTodayIcon /> {currentDate}
            </Typography>
            <Typography
              variant="h6"
              sx={{ mt: 1, color: "#0D47A1", fontWeight: "500" }}
            >
              {" "}
              {TemperatureCelsius ?? "N/A"}°C
            </Typography>
          </Box>

          <Box sx={{ alignContent: "center" }}>{renderTemperatureIcon()} </Box>
        </Box>
      </Box>
      
    </Box>
  );
};

export default MainWeather;
