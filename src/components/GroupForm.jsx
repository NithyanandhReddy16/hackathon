import { useEffect, useState } from "react";

const initialForm = {
  name: "",
  description: ""
};

function GroupForm({ mode = "create", groupData = null, onSubmit, buttonText }) {
  const [formData, setFormData] = useState(initialForm);

  useEffect(() => {
    if (mode === "edit" && groupData) {
      setFormData({
        name: groupData.name || "",
        description: groupData.description || ""
      });
    }
  }, [mode, groupData]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((previous) => ({ ...previous, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    onSubmit(formData);
    if (mode === "create") {
      setFormData(initialForm);
    }
  };

  return (
    <form className="card form-grid" onSubmit={handleSubmit}>
      <h3>{mode === "create" ? "Create Group" : "Update Group"}</h3>
      <label>
        Group Name
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Enter group name"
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
          placeholder="Short description"
        />
      </label>

      <button type="submit">{buttonText || (mode === "create" ? "Create" : "Update")}</button>
    </form>
  );
}

export default GroupForm;
