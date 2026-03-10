import { createSlice } from '@reduxjs/toolkit'

// Чтение корзины из localStorage
const getInitialCart = () => {
    try {
      const cartData = localStorage.getItem('pizzaCart')
      return cartData ? JSON.parse(cartData) : []
    } catch {
      return []
    }
}

const AppCart = createSlice({
    name: 'cart',
    initialState: {
        items: getInitialCart(),
        totalAmount: 0,
        totalCount: 0
    },
    reducers: {
		addToCart: (state, action) => { //функция для изменения состояния корзины
			const { id, name, price, url, discount = 0 } = action.payload
			const existingItem = state.items.find(item => item.id === id)
			
			if (existingItem) {
				existingItem.quantity += 1
			} else {
				const priceWithDiscount = price - (price * discount / 100)
				state.items.push({
				id,
				name,
				price,
				priceWithDiscount,
				url,
				discount,
				quantity: 1
				})
			}
        
        // Сохраняем в localStorage
        localStorage.setItem('pizzaCart', JSON.stringify(state.items))
		},

      //обновление корзины, если товаров количество меньше 0, то удаляем, если больше 0, то обновляем количество
		updateQuantity: (state, action) => {
			const { id, quantity } = action.payload
			const item = state.items.find(item => item.id === id)
			
			if (item) {
				if (quantity <= 0) {
					state.items = state.items.filter(item => item.id !== id)
				} else {
					item.quantity = quantity
				}
			}
		
	localStorage.setItem('pizzaCart', JSON.stringify(state.items))
	},

	//вычисляем сумму всех товаров
	calculateTotals: (state) => {
		state.totalCount = state.items.reduce((total, item) => total + item.quantity, 0)
		state.totalAmount = state.items.reduce((total, item) => {
			return total + (item.priceWithDiscount * item.quantity)
		}, 0)
	},
	
	clearCart: (state) => {
			state.items = []
			state.totalAmount = 0
			state.totalCount = 0
			
			// Также очищаем localStorage
			localStorage.removeItem('pizzaCart')
		}
	}
})

export const { 
    addToCart, 
    updateQuantity, 
    calculateTotals,
	clearCart
} = AppCart.actions;

export default AppCart.reducer;