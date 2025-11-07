import React from "react";
import { IconButton, Stack } from "@mui/material";
import BrightnessHighIcon from "@mui/icons-material/BrightnessHigh";
import Brightness3Icon from "@mui/icons-material/Brightness3";
// import GTranslateIcon from "@mui/icons-material/GTranslate";
import { useDispatch, useSelector } from "react-redux";
import { setStateMode } from "../../store/stateMode";
// import { setLanguage } from "../../store/translateState";


interface RootState {
  setStateMode: boolean;
  translate: string;
}

const ButtonThem: React.FC = () => {
  const dispatch = useDispatch();

  const darkMode = useSelector((state: RootState) => state.setStateMode);
  // const currentLang = useSelector((state: RootState) => state.translate);

  const toggleTheme = () => {
    dispatch(setStateMode(!darkMode));
  };

  // const toggleLanguage = () => {
  //   const newLang = currentLang === "en" ? "ar" : "en";
  //   console.log(newLang);
    
  //   dispatch(setLanguage(newLang));
  //   console.log(  dispatch(setLanguage(newLang)));
    
  // };


  return (
    <Stack direction="row" spacing={1} alignItems="center" justifyContent={'center'}>
      <IconButton onClick={toggleTheme} sx={{ color: "white" }}>
        {darkMode ? <BrightnessHighIcon /> : <Brightness3Icon />}
      </IconButton>

      {/* <Button
        onClick={toggleLanguage}
        variant="outlined"
        color="inherit"
        size="small"
        startIcon={<GTranslateIcon />}
        sx={{
          color: "white",
          borderColor: "white",
          textTransform: "none",
          "&:hover": { backgroundColor: "rgba(255,255,255,0.1)" },
        }}
      >
        {currentLang === "en" ? "العربية" : "English"}
      </Button> */}
    </Stack>
  );
};

export default ButtonThem;
