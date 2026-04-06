function Leaderboard({ items, loading }) {
  if (loading) {
    return <div className="card">Loading leaderboard...</div>;
  }

  if (items.length === 0) {
    return <div className="card">No leaderboard data available.</div>;
  }

  return (
    <section className="card">
      <h2>Top 3 Groups</h2>
      <ol className="leader-list">
        {items.map((group, index) => (
          <li key={group.id || index}>
            <span className="rank">#{index + 1}</span>
            <span className="group-name">{group.name || group.groupName}</span>
            <span className="group-score">{group.totalScore ?? group.score ?? 0} pts</span>
          </li>
        ))}
      </ol>
    </section>
  );
}

export default Leaderboard;
