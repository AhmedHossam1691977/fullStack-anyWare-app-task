import { configureStore } from "@reduxjs/toolkit";
import { state } from "./stateMode";
import { authReducer } from "./authState";

 const storeData = configureStore({
    reducer:{
        setStateMode:state,
        setAuth:authReducer
    },
});

export default storeData