import Spinner from './Spinner.jsx'

function UserDetails({ selectedUserId, selectedUser, loadingDetails }) {
  const hasSelection = selectedUserId !== null

  if (!hasSelection) {
    return <p className="empty-state">Sélectionne un utilisateur dans la liste.</p>
  }

  if (loadingDetails) {
    return <Spinner label="Chargement des détails..." />
  }

  if (!selectedUser) {
    return <p className="empty-state">Aucun détail à afficher.</p>
  }

  return (
    <div className="details">
      <div className="details-head">
        <img
          className="details-avatar"
          src={selectedUser.image}
          alt=""
          width="64"
          height="64"
        />
        <div className="details-title">
          <div className="details-name">
            {selectedUser.firstName} {selectedUser.lastName}
          </div>
          <div className="details-sub">@{selectedUser.username}</div>
        </div>
      </div>

      <dl className="kv">
        <div>
          <dt>Email</dt>
          <dd>{selectedUser.email}</dd>
        </div>
        <div>
          <dt>Téléphone</dt>
          <dd>{selectedUser.phone}</dd>
        </div>
        <div>
          <dt>Site</dt>
          <dd>{selectedUser.website}</dd>
        </div>
        <div>
          <dt>Entreprise</dt>
          <dd>{selectedUser.company?.name}</dd>
        </div>
        <div>
          <dt>Adresse</dt>
          <dd>
            {selectedUser.address?.city}, {selectedUser.address?.state}
          </dd>
        </div>
      </dl>
    </div>
  )
}

export default UserDetails

