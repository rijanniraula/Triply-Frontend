import { configureStore } from "@reduxjs/toolkit";
import { authAPI } from "./Services/authAPI";
import { useDispatch, useSelector } from "react-redux";
import { setupListeners } from "@reduxjs/toolkit/query";
import { combineReducers } from "redux";

const rootReducer = combineReducers({
  [authAPI.reducerPath]: authAPI.reducer,
});

const apiMiddlewares = [authAPI.middleware];

const store = configureStore({
  reducer: rootReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(...apiMiddlewares),
});

setupListeners(store.dispatch);

export type RootState = ReturnType<typeof store.getState>;

export const useAppDispatch = useDispatch.withTypes<typeof store.dispatch>();
export const useAppSelector = useSelector.withTypes<RootState>();

export default store;
