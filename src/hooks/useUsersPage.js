import { useCallback, useEffect, useRef, useState } from 'react'
import { errorToMessage, fetchUserById, fetchUsersList } from '../api/usersApi.js'

export function useUsersPage() {
  const [users, setUsers] = useState([])
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedUserId, setSelectedUserId] = useState(null)
  const [selectedUser, setSelectedUser] = useState(null)

  const [loadingUsers, setLoadingUsers] = useState(false)
  const [loadingDetails, setLoadingDetails] = useState(false)
  const [error, setError] = useState(null)

  const listAbortRef = useRef(null)
  const detailsAbortRef = useRef(null)

  const loadUsers = useCallback(async (query) => {
    if (listAbortRef.current) listAbortRef.current.abort()
    const controller = new AbortController()
    listAbortRef.current = controller

    setLoadingUsers(true)
    setError(null)
    try {
      const nextUsers = await fetchUsersList({ query, signal: controller.signal })
      setUsers(nextUsers)

      // Si l'utilisateur sélectionné n'est plus dans la liste, on reset le panneau détails.
      setSelectedUserId((prevId) => {
        if (prevId === null) return prevId
        const stillExists = nextUsers.some((u) => String(u.id) === String(prevId))
        return stillExists ? prevId : null
      })
      setSelectedUser((prevUser) => {
        if (!prevUser) return prevUser
        const stillExists = nextUsers.some((u) => String(u.id) === String(prevUser.id))
        return stillExists ? prevUser : null
      })
    } catch (err) {
      if (err?.name === 'AbortError') return
      setError(errorToMessage(err))
    } finally {
      setLoadingUsers(false)
    }
  }, [])

  const searchUsers = useCallback(
    async (query) => {
      await loadUsers(query)
    },
    [loadUsers]
  )

  const showAll = useCallback(async () => {
    setSearchQuery('')
    await loadUsers('')
  }, [loadUsers])

  const selectUser = useCallback(async (id) => {
    setSelectedUserId(id)
    setSelectedUser(null)

    if (detailsAbortRef.current) detailsAbortRef.current.abort()
    const controller = new AbortController()
    detailsAbortRef.current = controller

    setLoadingDetails(true)
    setError(null)
    try {
      const user = await fetchUserById(id, { signal: controller.signal })
      setSelectedUser(user)
    } catch (err) {
      if (err?.name === 'AbortError') return
      setError(errorToMessage(err))
    } finally {
      setLoadingDetails(false)
    }
  }, [])

  useEffect(() => {
    void loadUsers('')
    return () => {
      if (listAbortRef.current) listAbortRef.current.abort()
      if (detailsAbortRef.current) detailsAbortRef.current.abort()
    }
  }, [loadUsers])

  return {
    users,
    searchQuery,
    setSearchQuery,
    selectedUserId,
    selectedUser,
    loadingUsers,
    loadingDetails,
    error,
    searchUsers,
    showAll,
    selectUser,
  }
}

