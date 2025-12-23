import { combineReducers } from "@reduxjs/toolkit";
import userReducer from './featuers/user-slice'

const rootReducer = combineReducers({
    user: userReducer,
})

export default rootReducer