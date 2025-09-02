import { useState, useEffect } from "react";
import Navbar from "./Components/Navbar";
import EmployeeForm from "./Components/EmployeeForm";
import EmployeeList from "./Components/EmployeeList";

export default function App() {
  const [employees, setEmployees] = useState([]);
  const [editingEmployee, setEditingEmployee] = useState(null);

  useEffect(() => {
    // Initial Dummy Data
    setEmployees([
      { id: 1, name: "John Doe", role: "Frontend Developer", email: "john@example.com" },
      { id: 2, name: "Jane Smith", role: "Backend Developer", email: "jane@example.com" }
    ]);
  }, []);

  const addEmployee = (employee) => {
    setEmployees([...employees, { ...employee, id: Date.now() }]);
  };

  const updateEmployee = (updatedEmployee) => {
    setEmployees(
      employees.map((emp) => (emp.id === updatedEmployee.id ? updatedEmployee : emp))
    );
    setEditingEmployee(null);
  };

  const deleteEmployee = (id) => {
    setEmployees(employees.filter((emp) => emp.id !== id));
  };

  return (
     <div>
      <Navbar />
      <div className="container">
        <EmployeeForm
          addEmployee={addEmployee}
          updateEmployee={updateEmployee}
          editingEmployee={editingEmployee}
        />
        <EmployeeList
          employees={employees}
          onEdit={setEditingEmployee}
          onDelete={deleteEmployee}
        />
      </div>
    </div>
  );
}
