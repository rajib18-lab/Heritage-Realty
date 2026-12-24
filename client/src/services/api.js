const API_BASE = (import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api').replace(/\/$/, '')
let csrfToken = ''

async function request(path, options = {}) {
  const { csrf = false, ...fetchOptions } = options
  if (csrf && !csrfToken) await refreshCsrfToken()

  let response
  try {
    response = await fetch(`${API_BASE}${path}`, {
      ...fetchOptions,
      credentials: 'include',
      headers: {
        ...(fetchOptions.body ? { 'Content-Type': 'application/json' } : {}),
        ...(csrf ? { 'X-CSRF-Token': csrfToken } : {}),
        ...fetchOptions.headers,
      },
    })
  } catch {
    throw new Error('The API could not be reached. Make sure the backend server is running.')
  }

  const result = await response.json().catch(() => ({}))
  if (!response.ok) {
    const error = new Error(result.error || 'The request could not be completed.')
    error.status = response.status
    throw error
  }
  return result
}

export async function refreshCsrfToken() {
  const result = await request('/auth/csrf')
  csrfToken = result.csrfToken
  return csrfToken
}

export async function adminLogin(credentials) {
  const result = await request('/auth/login', { method: 'POST', body: JSON.stringify(credentials), csrf: true })
  csrfToken = result.csrfToken
  return result.data
}

export async function getCurrentAdmin() {
  try {
    const result = await request('/auth/me')
    return result.data
  } catch (error) {
    if (error.status === 401) {
      return null
    }
    throw error
  }
}

export async function adminLogout() {
  await request('/auth/logout', { method: 'POST', csrf: true })
  csrfToken = ''
}

export async function updateAdminPassword(values) {
  const result = await request('/auth/password', { method: 'PUT', body: JSON.stringify(values), csrf: true })
  csrfToken = result.csrfToken
}

export async function getAdminProperties() {
  const result = await request('/admin/properties')
  return result.data
}

export async function saveAdminProperty(property, id) {
  const result = await request(id ? `/admin/properties/${encodeURIComponent(id)}` : '/admin/properties', {
    method: id ? 'PUT' : 'POST',
    body: JSON.stringify(property),
    csrf: true,
  })
  return result.data
}

export function deleteAdminProperty(id) {
  return request(`/admin/properties/${encodeURIComponent(id)}`, { method: 'DELETE', csrf: true })
}

export async function getAdminEnquiries() {
  const result = await request('/admin/enquiries')
  return result.data
}

export async function updateAdminEnquiryStatus(id, status) {
  const result = await request(`/admin/enquiries/${encodeURIComponent(id)}/status`, {
    method: 'PATCH',
    body: JSON.stringify({ status }),
    csrf: true,
  })
  return result.data
}

export async function getProperties(params = new URLSearchParams()) {
  const query = params instanceof URLSearchParams ? params.toString() : new URLSearchParams(params).toString()
  const result = await request(`/properties${query ? `?${query}` : ''}`)
  return result.data
}

export async function getPropertyBySlug(slug) {
  const result = await request(`/properties/${encodeURIComponent(slug)}`)
  return result.data
}

export async function getLocations() {
  const result = await request('/locations')
  return result.data
}

export function submitEnquiry(enquiry) {
  return request('/enquiries', { method: 'POST', body: JSON.stringify(enquiry) })
}
