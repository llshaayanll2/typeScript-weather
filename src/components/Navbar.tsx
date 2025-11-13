import { Box, Button, TextField, Typography } from "@mui/material";
import "@fontsource/roboto/400.css";
import WbSunnyIcon from '@mui/icons-material/WbSunny';
import { useState } from "react";
import type { NavbarProps } from "../types";

const Navbar = ({ onSearch }: NavbarProps) => {
  const [searchCity, setSearchCity] = useState("");

  const handleSearchClick = () => {
    if (searchCity.trim()) {
      onSearch(searchCity);
    }
  };

  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "center",
    
      }}
    >
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          boxShadow: 3,
          bgcolor: "#FFFFFF",
          p: 2,
          width: "50%",
          borderRadius: 2,
        }}
      >
        <Box sx={{ gap: 1, display: "flex", alignItems: "center" }}>
          <WbSunnyIcon sx={{ fontSize: "30px", color: "#FFA726" }} />
          <Typography style={{ fontSize: "17px" }}>Weather App</Typography>
        </Box>
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <TextField
            variant="outlined"
            label="Search Your City"
            value={searchCity}
            onChange={(e) => setSearchCity(e.target.value)}
            onClick={handleSearchClick}
          />
          <Button variant="contained" onClick={handleSearchClick} sx={{ py: 2 }}>
            Search
          </Button>
        </Box>
      </Box>
    </Box>
  );
};

export default Navbar;
