import { Routes, Route, Navigate } from 'react-router-dom'
import GiftSelection from '@/pages/GiftSelection'
import GiftDetail from '@/pages/GiftDetail'
import Login from '@/pages/Login'
import AdminGifts from '@/pages/AdminGifts'

interface AppRoutesProps {
  session: any
}

export default function AppRoutes({ session }: AppRoutesProps) {
  return (
    <Routes>
      <Route path="/" element={<GiftSelection />} />
      <Route path="/gift/:id" element={<GiftDetail />} />
      <Route path="/admin/login" element={!session ? <Login /> : <Navigate to="/admin" />} />
      <Route path="/admin" element={session ? <AdminGifts /> : <Navigate to="/admin/login" />} />
    </Routes>
  )
}
