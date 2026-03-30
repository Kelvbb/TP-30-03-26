import ErrorBox from "../components/ErrorBox.jsx";
import UserDetails from "../components/UserDetails.jsx";
import UserList from "../components/UserList.jsx";
import { useUsersPage } from "../hooks/useUsersPage.js";
import { Profiler, useMemo } from "react";

function UsersView() {
  const {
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
  } = useUsersPage();

  const usersCountLabel = useMemo(() => {
    return `${users.length} utilisateur${users.length > 1 ? "s" : ""}`;
  }, [users.length]);

  const handleSubmitSearch = (e) => {
    e.preventDefault();
    void searchUsers(searchQuery);
  };

  const onRender = (
    id,
    phase,
    actualDuration,
    baseDuration,
    startTime,
    commitTime,
  ) => {
    console.log(`[Perf][${id}] ${phase}`, {
      actualDurationMs: Number(actualDuration.toFixed(2)),
      baseDurationMs: Number(baseDuration.toFixed(2)),
      startTimeMs: Number(startTime.toFixed(2)),
      commitTimeMs: Number(commitTime.toFixed(2)),
    });
  };

  return (
    <Profiler id="UsersView" onRender={onRender}>
      <div id="users-app">
        <header className="app-header">
          <h1>Users</h1>
          <p>C'est l'api DummyJSON — {usersCountLabel}</p>
        </header>

        <ErrorBox error={error} />

        <div className="users-layout">
          <UserList
            users={users}
            loading={loadingUsers}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            onSubmitSearch={handleSubmitSearch}
            onShowAll={showAll}
            onSelectUser={selectUser}
            selectedUserId={selectedUserId}
          />

          <section className="panel">
            <h2>Détails utilisateur</h2>
            <UserDetails
              selectedUserId={selectedUserId}
              selectedUser={selectedUser}
              loadingDetails={loadingDetails}
            />
          </section>
        </div>
      </div>
    </Profiler>
  );
}

export default UsersView;
