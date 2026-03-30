function AboutView() {
  return (
    <div id="users-app">
      <header className="app-header">
        <h1>About</h1>
        <p>Mini app React Router + fetch (DummyJSON).</p>
      </header>

      <div className="panel">
        <h2>Fonctionnalités</h2>
        <ul>
          <li>Liste utilisateurs</li>
          <li>Recherche</li>
          <li>Détails utilisateur</li>
          <li>Spinner + message d’erreur</li>
        </ul>
      </div>
    </div>
  )
}

export default AboutView

