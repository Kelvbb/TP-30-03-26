import { memo, useMemo } from 'react'
import Spinner from './Spinner.jsx'

function UserList({
  users,
  loading,
  searchQuery,
  onSearchChange,
  onSubmitSearch,
  onShowAll,
  onSelectUser,
  selectedUserId,
}) {
  const rows = useMemo(() => {
    return users.map((u) => {
      const id = u.id
      const name = `${u.firstName ?? ''} ${u.lastName ?? ''}`.trim()
      const isSelected = String(selectedUserId) === String(id)

      return (
        <li key={id}>
          <button
            type="button"
            className="user-pill"
            onClick={() => onSelectUser(id)}
            aria-current={isSelected}
          >
            <img
              className="user-avatar"
              src={u.image}
              alt=""
              width="28"
              height="28"
              loading="lazy"
            />
            <span className="user-pill-text">
              <span className="user-pill-name">{name || `#${id}`}</span>
              <span className="user-pill-sub">@{u.username}</span>
            </span>
          </button>
        </li>
      )
    })
  }, [onSelectUser, selectedUserId, users])

  return (
    <section className="panel">
      <h2>Liste utilisateurs</h2>

      <form className="search-form" onSubmit={onSubmitSearch}>
        <input
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Recherche (nom, username, email...)"
          aria-label="Recherche utilisateurs"
        />
        <button type="submit" disabled={loading}>
          Recherche
        </button>
        <button type="button" onClick={onShowAll} disabled={loading}>
          Tout
        </button>
      </form>

      {loading ? (
        <Spinner label="Chargement..." />
      ) : users.length > 0 ? (
        <ul className="user-list">{rows}</ul>
      ) : (
        <p className="empty-state">Aucun utilisateur trouvé.</p>
      )}
    </section>
  )
}

export default memo(UserList)

