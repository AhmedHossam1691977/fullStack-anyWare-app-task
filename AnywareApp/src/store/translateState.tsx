import { createSlice } from "@reduxjs/toolkit";
import i18n from "../i18n";

type LanguageState = string;


const persistedLang: LanguageState = localStorage.getItem("language") || "en";

i18n.changeLanguage(persistedLang);
document.dir = persistedLang === "ar" ? "rtl" : "ltr";

const translateSlice = createSlice({
  name: "translate",
  initialState: persistedLang,
  reducers: {
    setLanguage: (state, action) => {
      const newLang: LanguageState = action.payload;
      localStorage.setItem("language", newLang);
      i18n.changeLanguage(newLang);
      document.dir = newLang === "ar" ? "rtl" : "ltr";
      return newLang;
    },
  },
});

export const { setLanguage } = translateSlice.actions;
export const translateReducer = translateSlice.reducer;
