import { createContext, useContext, useReducer, useCallback } from 'react'
import toast from 'react-hot-toast'

const CartContext = createContext(null)

const cartReducer = (state, action) => {
  switch (action.type) {
    case 'ADD_ITEM': {
      const existing = state.items.find(
        (i) => i.id === action.payload.id && i.size === action.payload.size && i.color === action.payload.color
      )
      if (existing) {
        return {
          ...state,
          items: state.items.map((i) =>
            i.id === action.payload.id && i.size === action.payload.size && i.color === action.payload.color
              ? { ...i, quantity: i.quantity + (action.payload.quantity || 1) }
              : i
          ),
        }
      }
      return { ...state, items: [...state.items, { ...action.payload, quantity: action.payload.quantity || 1 }] }
    }
    case 'REMOVE_ITEM':
      return { ...state, items: state.items.filter((i) => i.cartKey !== action.payload) }
    case 'UPDATE_QTY':
      if (action.payload.quantity <= 0) {
        return { ...state, items: state.items.filter((i) => i.cartKey !== action.payload.cartKey) }
      }
      return {
        ...state,
        items: state.items.map((i) =>
          i.cartKey === action.payload.cartKey ? { ...i, quantity: action.payload.quantity } : i
        ),
      }
    case 'CLEAR':
      return { ...state, items: [] }
    default:
      return state
  }
}

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(cartReducer, { items: [] })

  const addItem = useCallback((product) => {
    const cartKey = `${product.id}-${product.size || 'default'}-${product.color || 'default'}`
    dispatch({ type: 'ADD_ITEM', payload: { ...product, cartKey } })
    toast.success(`${product.name} added to cart`, {
      style: { fontFamily: 'Inter', fontSize: '13px', letterSpacing: '0.02em' },
    })
  }, [])

  const removeItem = useCallback((cartKey) => {
    dispatch({ type: 'REMOVE_ITEM', payload: cartKey })
  }, [])

  const updateQty = useCallback((cartKey, quantity) => {
    dispatch({ type: 'UPDATE_QTY', payload: { cartKey, quantity } })
  }, [])

  const clearCart = useCallback(() => {
    dispatch({ type: 'CLEAR' })
  }, [])

  const total = state.items.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const count = state.items.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <CartContext.Provider value={{ items: state.items, total, count, addItem, removeItem, updateQty, clearCart }}>
      {children}
    </CartContext.Provider>
  )
}

export const useCart = () => {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used within CartProvider')
  return ctx
}
