import { useSelector, useDispatch } from 'react-redux'
import { useEffect } from 'react'
import { 
    addToCart, 
    updateQuantity, 
    calculateTotals,
    clearCart
} from '../components/appCart/AppCart'

const useCart = () => {
    const dispatch = useDispatch();
    const cart = useSelector((state) => state.cart);

    useEffect(() => {
        if (cart.items.length > 0) {
        dispatch(calculateTotals())
        }
    }, [])

    //функция добавления в корзину
    const addItemToCart = (itemData) => {
        dispatch(addToCart(itemData))
        dispatch(calculateTotals())
    }

    //функция обновление количества
    const updateItemQuantity = (itemId, quantity) => {
        dispatch(updateQuantity({ id: itemId, quantity }))
        dispatch(calculateTotals())
    }

    //функция очистки корзины
    const clearCartItems = () => {
        dispatch(clearCart());
    }

    return {
        cartItems: cart.items,
        totalAmount: cart.totalAmount,
        addToCart: addItemToCart,
        updateQuantity: updateItemQuantity,
        clearCart: clearCartItems
    }
}

export default useCart;