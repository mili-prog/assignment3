
import { useEffect, useState } from "react";

function EmployeeForm({ onAdd, editingEmployee }) {
  const initialForm = {
    name: "",
    empId: "",
    department: "",
    gender: "",
    phone: "",
    localAddress: "",
    permanentAddress: ""
  };

  const [form, setForm] = useState(initialForm);

  useEffect(() => {
    if (editingEmployee) {
      setForm({
        name: editingEmployee.name,
        empId: editingEmployee.empId,
        department: editingEmployee.department,
        gender: editingEmployee.gender,
        phone: editingEmployee.phone,
        localAddress: editingEmployee.localAddress,
        permanentAddress: editingEmployee.permanentAddress
      });
    } else {
      setForm(initialForm);
    }
  }, [editingEmployee]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm({
      ...form,
      [name]: value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const emptyField = Object.values(form).some(
      value => !value.trim()
    );

    if (emptyField) {
      alert("Please fill all fields");
      return;
    }

    const success = onAdd(form);

    if (success) {
        setForm(initialForm);
    }
  };

  return (
    <form className="employee-form" onSubmit={handleSubmit}>

      <input
        name="name"
        placeholder="Employee Name"
        value={form.name}
        onChange={handleChange}
        required
      />

      <input
        name="empId"
        placeholder="Employee ID"
        value={form.empId}
        onChange={handleChange}
        required
      />

      <input
        name="department"
        placeholder="Department Name"
        value={form.department}
        onChange={handleChange}
        required
      />

      <select
        name="gender"
        value={form.gender}
        onChange={handleChange}
        required
      >
        <option value="">Select Gender</option>
        <option value="Male">Male</option>
        <option value="Female">Female</option>
        <option value="Other">Other</option>
      </select>

      <input
        name="phone"
        placeholder="Phone Number"
        value={form.phone}
        onChange={handleChange}
        required
      />

      <input
        name="localAddress"
        placeholder="Local Address"
        value={form.localAddress}
        onChange={handleChange}
        required
      />

      <input
        name="permanentAddress"
        placeholder="Permanent Address"
        value={form.permanentAddress}
        onChange={handleChange}
        required
      />

      <button type="submit">
        {editingEmployee ? "Update Employee" : "Add Employee"}
      </button>

    </form>
  );
}

export default EmployeeForm;
