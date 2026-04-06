import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import GroupForm from "../components/GroupForm";
import {
  createGroup,
  deleteGroup,
  fetchGroupById,
  fetchGroups,
  updateGroup
} from "../store/slices/groupsSlice";
import {
  createMember,
  deleteMember,
  fetchMembersByGroup,
  updateMember
} from "../store/slices/membersSlice";

function RegisterGroup() {
  const dispatch = useDispatch();
  const { items: groups, selectedGroup } = useSelector((state) => state.groups);
  const { items: members } = useSelector((state) => state.members);

  const [editingGroupId, setEditingGroupId] = useState(null);
  const [memberForm, setMemberForm] = useState({ groupId: "", name: "", role: "" });
  const [editingMemberId, setEditingMemberId] = useState(null);

  useEffect(() => {
    dispatch(fetchGroups());
  }, [dispatch]);

  useEffect(() => {
    if (memberForm.groupId) {
      dispatch(fetchMembersByGroup(memberForm.groupId));
    }
  }, [dispatch, memberForm.groupId]);

  const handleCreateGroup = async (data) => {
    await dispatch(createGroup(data));
    dispatch(fetchGroups());
  };

  const handleUpdateGroup = async (data) => {
    await dispatch(updateGroup({ groupId: editingGroupId, data }));
    setEditingGroupId(null);
    dispatch(fetchGroups());
  };

  const handleEditGroup = (group) => {
    setEditingGroupId(group.id);
    dispatch(fetchGroupById(group.id));
  };

  const handleMemberChange = (event) => {
    const { name, value } = event.target;
    setMemberForm((previous) => ({ ...previous, [name]: value }));
  };

  const handleMemberSubmit = async (event) => {
    event.preventDefault();
    if (!memberForm.groupId) return;

    if (editingMemberId) {
      await dispatch(updateMember({ memberId: editingMemberId, data: memberForm }));
      setEditingMemberId(null);
    } else {
      await dispatch(createMember(memberForm));
    }

    dispatch(fetchMembersByGroup(memberForm.groupId));
    setMemberForm((previous) => ({ ...previous, name: "", role: "" }));
  };

  const startEditMember = (member) => {
    setEditingMemberId(member.id);
    setMemberForm({
      groupId: member.groupId || "",
      name: member.name || "",
      role: member.role || ""
    });
  };

  return (
    <section className="page-grid">
      {editingGroupId ? (
        <GroupForm
          mode="edit"
          groupData={selectedGroup}
          onSubmit={handleUpdateGroup}
          buttonText="Update Group"
        />
      ) : (
        <GroupForm mode="create" onSubmit={handleCreateGroup} buttonText="Create Group" />
      )}

      <div className="card">
        <h3>All Groups</h3>
        <ul className="simple-list">
          {groups.map((group) => (
            <li key={group.id}>
              <strong>{group.name}</strong>
              <span>{group.description || "No description"}</span>
              <div className="actions-row">
                <button type="button" onClick={() => handleEditGroup(group)}>
                  Edit
                </button>
                <button type="button" className="danger" onClick={() => dispatch(deleteGroup(group.id))}>
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <form className="card form-grid" onSubmit={handleMemberSubmit}>
        <h3>{editingMemberId ? "Update Member" : "Create Member"}</h3>

        <label>
          Group
          <select name="groupId" value={memberForm.groupId} onChange={handleMemberChange} required>
            <option value="">Select group</option>
            {groups.map((group) => (
              <option key={group.id} value={group.id}>
                {group.name}
              </option>
            ))}
          </select>
        </label>

        <label>
          Member Name
          <input
            type="text"
            name="name"
            value={memberForm.name}
            onChange={handleMemberChange}
            placeholder="Enter member name"
            required
          />
        </label>

        <label>
          Role
          <input
            type="text"
            name="role"
            value={memberForm.role}
            onChange={handleMemberChange}
            placeholder="Developer, Designer..."
          />
        </label>

        <button type="submit">{editingMemberId ? "Update Member" : "Create Member"}</button>
      </form>

      <div className="card">
        <h3>Members In Selected Group</h3>
        <ul className="simple-list">
          {members.map((member) => (
            <li key={member.id}>
              <strong>{member.name}</strong>
              <span>{member.role || "No role"}</span>
              <div className="actions-row">
                <button type="button" onClick={() => startEditMember(member)}>
                  Edit
                </button>
                <button
                  type="button"
                  className="danger"
                  onClick={async () => {
                    await dispatch(deleteMember(member.id));
                    if (memberForm.groupId) {
                      dispatch(fetchMembersByGroup(memberForm.groupId));
                    }
                  }}
                >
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

export default RegisterGroup;
