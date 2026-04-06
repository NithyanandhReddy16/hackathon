import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import Leaderboard from "../components/Leaderboard";
import { fetchTopGroups } from "../store/slices/leaderboardSlice";

function LeaderboardPage() {
  const dispatch = useDispatch();
  const { items, status } = useSelector((state) => state.leaderboard);

  useEffect(() => {
    dispatch(fetchTopGroups());
  }, [dispatch]);

  return (
    <section className="page-grid">
      <Leaderboard items={items} loading={status === "loading"} />
      <button className="card" type="button" onClick={() => dispatch(fetchTopGroups())}>
        Refresh Leaderboard
      </button>
    </section>
  );
}

export default LeaderboardPage;
