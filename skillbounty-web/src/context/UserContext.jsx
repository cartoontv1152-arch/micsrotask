import { createContext, useContext, useState, useEffect } from 'react'

const UserContext = createContext()

export function UserProvider({ children }) {
  const [userType, setUserType] = useState(() => {
    return localStorage.getItem('userType') || null
  })
  const [userData, setUserData] = useState(() => {
    const saved = localStorage.getItem('userData')
    return saved ? JSON.parse(saved) : null
  })

  useEffect(() => {
    if (userType) {
      localStorage.setItem('userType', userType)
    } else {
      localStorage.removeItem('userType')
    }
  }, [userType])

  useEffect(() => {
    if (userData) {
      localStorage.setItem('userData', JSON.stringify(userData))
    } else {
      localStorage.removeItem('userData')
    }
  }, [userData])

  const login = (type, data) => {
    setUserType(type)
    setUserData(data)
  }

  const logout = () => {
    setUserType(null)
    setUserData(null)
    localStorage.clear()
  }

  return (
    <UserContext.Provider value={{ userType, userData, login, logout }}>
      {children}
    </UserContext.Provider>
  )
}

export function useUser() {
  const context = useContext(UserContext)
  if (!context) {
    throw new Error('useUser must be used within UserProvider')
  }
  return context
}


