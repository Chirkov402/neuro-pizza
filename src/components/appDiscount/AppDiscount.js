import { createSlice } from '@reduxjs/toolkit'

const AppDiscount = createSlice({
	name: 'discount',
	initialState: {
		value: 0,
		isActive: false
	},
  reducers: {
		setDiscount: (state, action) => {
		state.value = action.payload
		state.isActive = action.payload > 0
		},
		clearDiscount: (state) => {
		state.value = 0
		state.isActive = false
		}
  	}
})

export const { setDiscount, clearDiscount } = AppDiscount.actions
export default AppDiscount.reducer