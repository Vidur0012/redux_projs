import {useSelector, useDispatch} from "react-redux"
import { type AppDispatchType, type RootStateType } from "./store"

export const useAppSelector = useSelector.withTypes<RootStateType>();
export const useAppDispatch = useDispatch<AppDispatchType>;