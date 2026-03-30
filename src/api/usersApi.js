const USERS_URL = 'https://dummyjson.com/users'
const USERS_SEARCH_URL = 'https://dummyjson.com/users/search'
const USER_BY_ID_URL = (id) => `https://dummyjson.com/users/${id}`

function toErrorMessage(err) {
  if (err && typeof err === 'object' && 'message' in err) return err.message
  return String(err)
}

export async function fetchUsersList({ query, signal }) {
  const trimmed = query?.trim() ?? ''
  const url =
    trimmed.length > 0
      ? `${USERS_SEARCH_URL}?q=${encodeURIComponent(trimmed)}`
      : `${USERS_URL}?limit=30`

  const res = await fetch(url, { signal })
  if (!res.ok) throw new Error(`Erreur HTTP ${res.status} (${res.statusText})`)

  const data = await res.json()
  return data?.users ?? []
}

export async function fetchUserById(id, { signal }) {
  const res = await fetch(USER_BY_ID_URL(id), { signal })
  if (!res.ok) throw new Error(`Erreur HTTP ${res.status} (${res.statusText})`)

  return res.json()
}

export function errorToMessage(err) {
  return toErrorMessage(err)
}

