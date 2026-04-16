import { Outlet, useNavigate } from 'react-router-dom'
import { useAuthStore } from '../../store/authStore'
import { useEffect } from 'react'

function AppLayout() {
  const { token } = useAuthStore()
  const navigate = useNavigate()

    useEffect(() => {
    if (!token) {
      navigate('/login')
    }
  }, [token, navigate])
  return (
    <div>
      <div>Sidebar goes here</div>      
      <Outlet />       
    </div>
  )
}
  


export default AppLayout