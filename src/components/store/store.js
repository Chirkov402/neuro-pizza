import { configureStore } from '@reduxjs/toolkit'
import AppCart from '../appCart/AppCart'
import AppDiscount from '../appDiscount/AppDiscount'

//центральное хранилище 
const store = configureStore({
    reducer: {
		cart: AppCart,
		discount: AppDiscount,
    },
})

export default store;