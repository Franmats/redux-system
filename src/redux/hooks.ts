import {  useDispatch, useSelector } from "react-redux";
import type {TypedUseSelectorHook} from"react-redux";
import type { RootState, AppDispatch } from "./store/store";

// Usalos en vez de useDispatch/useSelector
export const useAppDispatch = () => useDispatch<AppDispatch>();
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
