import { useState, useEffect } from "react";

const EmployeeForm = ({ addEmployee, updateEmployee, editingEmployee }) => {
    const [formData, setFormData] = useState({ name: "", role: "", email: "" });

  useEffect(() => {
    if (editingEmployee) {
      setFormData(editingEmployee);
    } else {
      setFormData({ name: "", role: "", email: "" });
    }
  }, [editingEmployee]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.role || !formData.email) return;
    editingEmployee ? updateEmployee(formData) : addEmployee(formData);
    setFormData({ name: "", role: "", email: "" });
  };
  return (
    <form onSubmit={handleSubmit} className="card">
      <h2>{editingEmployee ? "Edit Employee" : "Add Employee"}</h2>
      <div className="form-grid">
        <input
          type="text"
          name="name"
          placeholder="Name"
          value={formData.name}
          onChange={handleChange}
        />
        <input
          type="text"
          name="role"
          placeholder="Role"
          value={formData.role}
          onChange={handleChange}
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
        />
      </div>
      <button type="submit">{editingEmployee ? "Update" : "Add"}</button>
    </form>
  )
}

export default EmployeeForm