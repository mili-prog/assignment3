
function EmployeeCard({ employee, onEdit, onDelete }) {
  return (
    <div className="employee-card">

      <h3>{employee.name}</h3>

      <p><strong>Employee ID:</strong> {employee.empId}</p>
      <p><strong>Department:</strong> {employee.department}</p>
      <p><strong>Gender:</strong> {employee.gender}</p>
      <p><strong>Phone:</strong> {employee.phone}</p>
      <p><strong>Local Address:</strong> {employee.localAddress}</p>
      <p><strong>Permanent Address:</strong> {employee.permanentAddress}</p>

      <button onClick={onEdit}>Edit</button>

      <button className="delete-btn" onClick={onDelete}>
        Delete
      </button>

    </div>
  );
}

export default EmployeeCard;
