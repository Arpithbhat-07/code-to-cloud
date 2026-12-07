import { useCallback, useEffect, useRef, useState } from 'react'
import Navbar from './components/Navbar'
import TaskManager from './components/TaskManager'
import Footer from './components/Footer'
import { checkHealth as fetchHealth } from './services/api'

export default function App() {
  const [backendStatus, setBackendStatus] = useState('checking')
  const [refreshTrigger, setRefreshTrigger] = useState(0)
  const healthControllerRef = useRef(null)

  const runHealthCheck = useCallback(async (signal) => {
    setBackendStatus('checking')

    try {
      const data = await fetchHealth(signal)
      if (signal?.aborted) return
      setBackendStatus(data?.status === 'healthy' ? 'connected' : 'disconnected')
    } catch (err) {
      if (err.name === 'AbortError' && signal?.aborted) return
      setBackendStatus('disconnected')
    }
  }, [])

  useEffect(() => {
    const controller = new AbortController()
    healthControllerRef.current = controller
    runHealthCheck(controller.signal)
    return () => {
      controller.abort()
    }
  }, [runHealthCheck])

  const handleRetryAll = useCallback(() => {
    if (healthControllerRef.current) {
      healthControllerRef.current.abort()
    }
    const controller = new AbortController()
    healthControllerRef.current = controller
    runHealthCheck(controller.signal)
    setRefreshTrigger((prev) => prev + 1)
  }, [runHealthCheck])

  const handleBackendError = useCallback((message) => {
    if (message && message.toLowerCase().includes('unable to connect')) {
      setBackendStatus('disconnected')
    }
  }, [])

  const handleBackendSuccess = useCallback(() => {
    setBackendStatus((prev) => (prev === 'disconnected' ? 'connected' : prev))
  }, [])

  return (
    <div className="flex min-h-screen flex-col bg-[#0B0F19] text-slate-100">
      <Navbar backendStatus={backendStatus} onRetry={handleRetryAll} />
      <main className="mx-auto w-full max-w-4xl flex-1 px-4 sm:px-6">
        <TaskManager
          refreshTrigger={refreshTrigger}
          onRetryAll={handleRetryAll}
          onBackendError={handleBackendError}
          onBackendSuccess={handleBackendSuccess}
        />
      </main>
      <Footer />
    </div>
  )
}
