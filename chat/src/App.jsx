
import { Routes, Route, Navigate } from 'react-router-dom'
import Login from './pages/Login'
import Signup from './pages/Signup'
import { Userchat } from './pages/Userchat';
import { useContext, useEffect } from 'react'
import { GlobalContext } from './context/Context.jsx'
import api from './api/axios.js'
import ChatScreen from './pages/ChatScreen.jsx';

export default function App() {

  const { state, dispatch } = useContext(GlobalContext)

  const checklogin = async () => {
    try {
      const apires = await api.get('/me')

      console.log(apires.data)

      dispatch({
        type: "USER_LOGIN",
        user: apires.data.user
      })

    } catch (err) {

      dispatch({
        type: "USER_LOGOUT"
      })

      console.log(err.response?.data || err.message)
    }
  }

  useEffect(() => {
    checklogin()
  }, [])

  if (state.isLogin === null) {
    return <div>Loading...</div>
  }

  return (
    <Routes>

      {!state.isLogin ? (
        <>
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="*" element={<Navigate to="/login" replace />} />
        </>
      ) : (
        <>
          <Route path="/" element={<Userchat />} />
          <Route path="/chat/:userid" element={<ChatScreen />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </>
      )}

    </Routes>
  )
}
