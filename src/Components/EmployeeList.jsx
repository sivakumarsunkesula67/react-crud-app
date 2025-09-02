import React from 'react'

const EmployeeList = ({ employees, onEdit, onDelete }) => {
  return (
     <div className="card">
      <h2>Employee List</h2>
      {employees.length === 0 ? (
        <p className="empty">No employees found.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Role</th>
              <th>Email</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {employees.map((emp) => (
              <tr key={emp.id}>
                <td>{emp.name}</td>
                <td>{emp.role}</td>
                <td>{emp.email}</td>
                <td>
                  <button className="btn-edit" onClick={() => onEdit(emp)}>Edit</button>
                  <button className="btn-delete" onClick={() => onDelete(emp.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  )
}

export default EmployeeList