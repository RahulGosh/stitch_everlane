import { createContext, useContext, useReducer, useCallback } from 'react'
import toast from 'react-hot-toast'

const WishlistContext = createContext(null)

const wishlistReducer = (state, action) => {
  switch (action.type) {
    case 'TOGGLE': {
      const exists = state.items.some((i) => i.id === action.payload.id)
      if (exists) {
        return { ...state, items: state.items.filter((i) => i.id !== action.payload.id) }
      }
      return { ...state, items: [...state.items, action.payload] }
    }
    case 'REMOVE':
      return { ...state, items: state.items.filter((i) => i.id !== action.payload) }
    default:
      return state
  }
}

export function WishlistProvider({ children }) {
  const [state, dispatch] = useReducer(wishlistReducer, { items: [] })

  const toggle = useCallback((product) => {
    const exists = state.items.some((i) => i.id === product.id)
    dispatch({ type: 'TOGGLE', payload: product })
    toast.success(exists ? 'Removed from wishlist' : 'Added to wishlist', {
      style: { fontFamily: 'Inter', fontSize: '13px', letterSpacing: '0.02em' },
    })
  }, [state.items])

  const isWishlisted = useCallback((id) => state.items.some((i) => i.id === id), [state.items])

  const removeItem = useCallback((id) => {
    dispatch({ type: 'REMOVE', payload: id })
  }, [])

  return (
    <WishlistContext.Provider value={{ items: state.items, count: state.items.length, toggle, isWishlisted, removeItem }}>
      {children}
    </WishlistContext.Provider>
  )
}

export const useWishlist = () => {
  const ctx = useContext(WishlistContext)
  if (!ctx) throw new Error('useWishlist must be used within WishlistProvider')
  return ctx
}
