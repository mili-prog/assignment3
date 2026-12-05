
import { useState } from "react";
import EmployeeForm from "./components/EmployeeForm";
import EmployeeList from "./components/EmployeeList";
import SearchFilter from "./components/SearchFilter";
import "./App.css";

function App() {
  const [employees, setEmployees] = useState([]);
  const [editingEmployee, setEditingEmployee] = useState(null);
  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState("");

  // Add or Update Employee
  const handleAdd = (employee) => {
    const duplicate = employees.some(
      (emp) =>
        emp.empId.toLowerCase() === employee.empId.toLowerCase() &&
        emp.id !== editingEmployee?.id
    );

    if (duplicate) {
      alert("Employee ID already exists!");
      return false;
    }

    if (editingEmployee) {
      setEmployees((prev) =>
        prev.map((emp) =>
          emp.id === editingEmployee.id
            ? { ...employee, id: emp.id }
            : emp
        )
      );

      setEditingEmployee(null);
      alert("Employee updated successfully!");
    } else {
      const newEmployee = {
        ...employee,
        id: Date.now()
      };

      setEmployees((prev) => [...prev, newEmployee]);
      alert("Employee added successfully!");
    }

    return true;
  };

  // Delete Employee
  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete?")) {
      setEmployees((prev) =>
        prev.filter((emp) => emp.id !== id)
      );

      if (editingEmployee?.id === id) {
        setEditingEmployee(null);
      }
    }
  };

  // Edit Employee
  const handleEdit = (employee) => {
    setEditingEmployee(employee);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Get Departments
  const departments = [
    ...new Set(employees.map((emp) => emp.department))
  ];

  // Search and Filter
  const filteredEmployees = employees.filter((emp) => {
    const searchMatch =
      emp.name.toLowerCase().includes(search.toLowerCase()) ||
      emp.empId.toLowerCase().includes(search.toLowerCase());

    const departmentMatch =
      department === "" || emp.department === department;

    return searchMatch && departmentMatch;
  });

  return (
    <div className="container">

      <h1>Employee Directory</h1>

      <div className="count-box">
        Total Employees: {employees.length}
      </div>

      <h2>
        {editingEmployee ? "Edit Employee" : "Add Employee"}
      </h2>

      <EmployeeForm
        key={editingEmployee?.id || "new"}
        onAdd={handleAdd}
        editingEmployee={editingEmployee}
      />

      {editingEmployee && (
        <button
          className="cancel-btn"
          onClick={() => setEditingEmployee(null)}
        >
          Cancel Edit
        </button>
      )}

      <h2>Employee List</h2>

      <SearchFilter
        search={search}
        setSearch={setSearch}
        department={department}
        setDepartment={setDepartment}
        departments={departments}
      />

      <EmployeeList
        employees={filteredEmployees}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />

    </div>
  );
}

export default App;
