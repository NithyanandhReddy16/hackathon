import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  createSprint,
  deleteSprint,
  fetchSprints,
  updateSprint
} from "../store/slices/sprintsSlice";

function Home() {
  const dispatch = useDispatch();
  const { items: sprints, status } = useSelector((state) => state.sprints);

  const [formData, setFormData] = useState({ name: "", description: "" });
  const [editingSprintId, setEditingSprintId] = useState(null);

  useEffect(() => {
    dispatch(fetchSprints());
  }, [dispatch]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((previous) => ({ ...previous, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (editingSprintId) {
      dispatch(updateSprint({ sprintId: editingSprintId, data: formData }));
      setEditingSprintId(null);
    } else {
      dispatch(createSprint(formData));
    }

    setFormData({ name: "", description: "" });
  };

  const startEdit = (sprint) => {
    setEditingSprintId(sprint.id);
    setFormData({
      name: sprint.name || "",
      description: sprint.description || ""
    });
  };

  return (
    <section className="page-grid">
      <div className="card">
        <h1>Home</h1>
        <p>This page manages Sprint APIs.</p>
      </div>

      <form className="card form-grid" onSubmit={handleSubmit}>
        <h3>{editingSprintId ? "Update Sprint" : "Create Sprint"}</h3>

        <label>
          Sprint Name
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Sprint 1"
            required
          />
        </label>

        <label>
          Description
          <input
            type="text"
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Sprint details"
          />
        </label>

        <button type="submit">{editingSprintId ? "Update Sprint" : "Create Sprint"}</button>
      </form>

      <div className="card">
        <h3>All Sprints</h3>
        {status === "loading" && <p>Loading...</p>}
        <ul className="simple-list">
          {sprints.map((sprint) => (
            <li key={sprint.id}>
              <strong>{sprint.name || `Sprint ${sprint.id}`}</strong>
              <span>{sprint.description || "No description"}</span>
              <div className="actions-row">
                <button type="button" onClick={() => startEdit(sprint)}>
                  Edit
                </button>
                <button type="button" className="danger" onClick={() => dispatch(deleteSprint(sprint.id))}>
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

export default Home;
