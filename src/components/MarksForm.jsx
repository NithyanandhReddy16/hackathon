import { useEffect, useState } from "react";

const initialForm = {
  groupId: "",
  sprintId: "",
  score: "",
  remarks: ""
};

function MarksForm({ mode = "create", markData = null, onSubmit, groups, sprints }) {
  const [formData, setFormData] = useState(initialForm);

  useEffect(() => {
    if (mode === "edit" && markData) {
      setFormData({
        groupId: markData.groupId || "",
        sprintId: markData.sprintId || "",
        score: markData.score || "",
        remarks: markData.remarks || ""
      });
    }
  }, [mode, markData]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((previous) => ({ ...previous, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    onSubmit({
      ...formData,
      score: Number(formData.score)
    });

    if (mode === "create") {
      setFormData(initialForm);
    }
  };

  return (
    <form className="card form-grid" onSubmit={handleSubmit}>
      <h3>{mode === "create" ? "Add Marks" : "Update Marks"}</h3>

      <label>
        Group
        <select name="groupId" value={formData.groupId} onChange={handleChange} required>
          <option value="">Select group</option>
          {groups.map((group) => (
            <option key={group.id} value={group.id}>
              {group.name}
            </option>
          ))}
        </select>
      </label>

      <label>
        Sprint
        <select name="sprintId" value={formData.sprintId} onChange={handleChange} required>
          <option value="">Select sprint</option>
          {sprints.map((sprint) => (
            <option key={sprint.id} value={sprint.id}>
              {sprint.name || `Sprint ${sprint.id}`}
            </option>
          ))}
        </select>
      </label>

      <label>
        Score
        <input
          type="number"
          name="score"
          value={formData.score}
          onChange={handleChange}
          placeholder="Enter score"
          required
        />
      </label>

      <label>
        Remarks
        <input
          type="text"
          name="remarks"
          value={formData.remarks}
          onChange={handleChange}
          placeholder="Optional comments"
        />
      </label>

      <button type="submit">{mode === "create" ? "Save Marks" : "Update Marks"}</button>
    </form>
  );
}

export default MarksForm;
