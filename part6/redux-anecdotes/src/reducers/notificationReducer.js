import { createSlice } from "@reduxjs/toolkit";

const initialState = null

const notificationSlice = createSlice({
    name: 'notification',
    initialState,
    reducers: {
        addNotifiction(state, action) {
            state = action.payload
            return state
        },
        removeNotication(state, action) {
            return state = null
        }
    }
})

export const setNotification = (message) => {
    return async dispatch => {
        dispatch(addNotifiction(message))

        setTimeout(() => {
            dispatch(removeNotification)
        }, 5000) 
    }
}

export const { addNotifiction, removeNotification } = notificationSlice.actions
export default notificationSlice.reducer