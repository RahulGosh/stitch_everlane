import { Routes, Route } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import { CartProvider } from '@/contexts/CartContext'
import { WishlistProvider } from '@/contexts/WishlistContext'
import Layout from '@/components/layout/Layout'

import Home from '@/pages/Home'
import About from '@/pages/About'
import Blog from '@/pages/Blog'
import BlogDetail from '@/pages/BlogDetail'
import Stores from '@/pages/Stores'
import ProductListing from '@/pages/ProductListing'
import ProductDetail from '@/pages/ProductDetail'
import Search from '@/pages/Search'
import Cart from '@/pages/Cart'
import Wishlist from '@/pages/Wishlist'
import Checkout from '@/pages/Checkout'
import Login from '@/pages/Login'
import Signup from '@/pages/Signup'
import ForgotPassword from '@/pages/ForgotPassword'
import Profile from '@/pages/Profile'
import Orders from '@/pages/Orders'
import NotFound from '@/pages/NotFound'

export default function App() {
  return (
    <CartProvider>
      <WishlistProvider>
        <Layout>
          <AnimatePresence mode="wait">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/blog" element={<Blog />} />
              <Route path="/blog/:slug" element={<BlogDetail />} />
              <Route path="/stores" element={<Stores />} />
              <Route path="/collections/:category" element={<ProductListing />} />
              <Route path="/product/:id" element={<ProductDetail />} />
              <Route path="/search" element={<Search />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/wishlist" element={<Wishlist />} />
              <Route path="/checkout" element={<Checkout />} />
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<Signup />} />
              <Route path="/forgot-password" element={<ForgotPassword />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="/profile/orders" element={<Orders />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </AnimatePresence>
        </Layout>
      </WishlistProvider>
    </CartProvider>
  )
}
