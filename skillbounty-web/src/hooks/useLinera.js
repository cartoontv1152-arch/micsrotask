import { useState, useEffect } from 'react'
import { checkLineraConnection } from '../utils/linera'

export function useLinera() {
  const [isConnected, setIsConnected] = useState(false)
  const [isChecking, setIsChecking] = useState(true)

  useEffect(() => {
    async function checkConnection() {
      const connected = await checkLineraConnection()
      setIsConnected(connected)
      setIsChecking(false)
    }
    
    checkConnection()
    // Check every 5 seconds
    const interval = setInterval(checkConnection, 5000)
    return () => clearInterval(interval)
  }, [])

  return { isConnected, isChecking }
}

