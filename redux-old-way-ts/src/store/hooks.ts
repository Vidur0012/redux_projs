import { useDispatch, useSelector } from "react-redux";
import type { AppDispatchType, RootType } from "./store";

export const useAppDispatch = useDispatch.withTypes<AppDispatchType>();
export const useAppSelector = useSelector.withTypes<RootType>();