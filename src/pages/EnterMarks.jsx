import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import MarksForm from "../components/MarksForm";
import { fetchGroups } from "../store/slices/groupsSlice";
import { fetchSprints } from "../store/slices/sprintsSlice";
import {
  createMark,
  deleteMark,
  fetchMarkById,
  fetchMarks,
  fetchMarksByGroup,
  updateMark
} from "../store/slices/marksSlice";

function EnterMarks() {
  const dispatch = useDispatch();

  const { items: groups } = useSelector((state) => state.groups);
  const { items: sprints } = useSelector((state) => state.sprints);
  const { items: marks, selectedMark, status } = useSelector((state) => state.marks);

  const [editingMarkId, setEditingMarkId] = useState(null);
  const [groupFilterId, setGroupFilterId] = useState("");

  useEffect(() => {
    dispatch(fetchGroups());
    dispatch(fetchSprints());
    dispatch(fetchMarks());
  }, [dispatch]);

  const handleCreate = async (data) => {
    await dispatch(createMark(data));
    dispatch(fetchMarks());
  };

  const handleUpdate = async (data) => {
    await dispatch(updateMark({ marksId: editingMarkId, data }));
    setEditingMarkId(null);
    dispatch(fetchMarks());
  };

  const handleEdit = (mark) => {
    setEditingMarkId(mark.id);
    dispatch(fetchMarkById(mark.id));
  };

  const handleFilter = () => {
    if (!groupFilterId) {
      dispatch(fetchMarks());
      return;
    }

    dispatch(fetchMarksByGroup(groupFilterId));
  };

  return (
    <section className="page-grid">
      {editingMarkId ? (
        <MarksForm
          mode="edit"
          markData={selectedMark}
          onSubmit={handleUpdate}
          groups={groups}
          sprints={sprints}
        />
      ) : (
        <MarksForm mode="create" onSubmit={handleCreate} groups={groups} sprints={sprints} />
      )}

      <div className="card form-grid">
        <h3>Filter Marks By Group</h3>
        <select value={groupFilterId} onChange={(event) => setGroupFilterId(event.target.value)}>
          <option value="">All groups</option>
          {groups.map((group) => (
            <option key={group.id} value={group.id}>
              {group.name}
            </option>
          ))}
        </select>
        <button type="button" onClick={handleFilter}>
          Apply Filter
        </button>
      </div>

      <div className="card">
        <h3>Marks List</h3>
        {status === "loading" && <p>Loading marks...</p>}
        <ul className="simple-list">
          {marks.map((mark) => (
            <li key={mark.id}>
              <strong>Score: {mark.score}</strong>
              <span>
                Group: {mark.groupId} | Sprint: {mark.sprintId}
              </span>
              <span>{mark.remarks || "No remarks"}</span>
              <div className="actions-row">
                <button type="button" onClick={() => handleEdit(mark)}>
                  Edit
                </button>
                <button type="button" className="danger" onClick={() => dispatch(deleteMark(mark.id))}>
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default EnterMarks;
