const REQUEST_TIMEOUT_MS = 8000

export function getApiUrl() {
  const raw = import.meta.env.VITE_API_URL
  return typeof raw === 'string' ? raw.trim().replace(/\/+$/, '') : ''
}

function extractErrorMessage(payload, fallback) {
  if (!payload || typeof payload !== 'object') {
    return fallback
  }
  if (typeof payload.detail === 'string') {
    return payload.detail
  }
  if (Array.isArray(payload.detail) && payload.detail.length > 0) {
    const first = payload.detail[0]
    if (first && typeof first.msg === 'string') {
      return first.msg
    }
  }
  return fallback
}

async function request(path, options = {}) {
  const apiUrl = getApiUrl()
  if (!apiUrl) {
    throw new Error('VITE_API_URL is not configured in frontend/.env.')
  }

  const controller = new AbortController()
  let didTimeout = false
  const timeoutId = setTimeout(() => {
    didTimeout = true
    controller.abort()
  }, REQUEST_TIMEOUT_MS)

  const handleExternalAbort = () => controller.abort()
  if (options.signal) {
    if (options.signal.aborted) {
      clearTimeout(timeoutId)
      throw new DOMException('Aborted', 'AbortError')
    }
    options.signal.addEventListener('abort', handleExternalAbort, { once: true })
  }

  try {
    const response = await fetch(`${apiUrl}${path}`, {
      ...options,
      headers: {
        Accept: 'application/json',
        ...(options.body ? { 'Content-Type': 'application/json' } : {}),
        ...options.headers,
      },
      signal: controller.signal,
    })

    let data = null
    const contentType = response.headers.get('content-type') || ''
    if (contentType.includes('application/json')) {
      try {
        data = await response.json()
      } catch {
        throw new Error('Received invalid JSON response from server.')
      }
    }

    if (!response.ok) {
      throw new Error(extractErrorMessage(data, `Request failed with HTTP ${response.status}.`))
    }

    if (data === null) {
      throw new Error('Server returned an empty or non-JSON response.')
    }

    return data
  } catch (err) {
    if (err.name === 'AbortError') {
      if (didTimeout) {
        throw new Error('Request timed out. Please check if the backend server is running.')
      }
      throw err
    }
    if (err instanceof TypeError) {
      throw new Error('Unable to connect to the backend server.')
    }
    throw err
  } finally {
    clearTimeout(timeoutId)
    if (options.signal) {
      options.signal.removeEventListener('abort', handleExternalAbort)
    }
  }
}

export function checkHealth(signal) {
  return request('/health', { method: 'GET', signal })
}

export function getTasks(signal) {
  return request('/api/tasks', { method: 'GET', signal })
}

export function getTask(id) {
  return request(`/api/tasks/${id}`, { method: 'GET' })
}

export function createTask(data) {
  return request('/api/tasks', {
    method: 'POST',
    body: JSON.stringify(data),
  })
}

export function updateTask(id, data) {
  return request(`/api/tasks/${id}`, {
    method: 'PATCH',
    body: JSON.stringify(data),
  })
}

export function deleteTask(id) {
  return request(`/api/tasks/${id}`, {
    method: 'DELETE',
  })
}
