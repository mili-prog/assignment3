
import EmployeeCard from "./EmployeeCard";

function EmployeeList({ employees, onEdit, onDelete }) {
  return (
    <div className="employee-list">

      {employees.length === 0 ? (
        <p className="no-data">No employees found.</p>
      ) : (
        employees.map((employee) => (
          <EmployeeCard
            key={employee.id}
            employee={employee}
            onEdit={() => onEdit(employee)}
            onDelete={() => onDelete(employee.id)}
          />
        ))
      )}

    </div>
  );
}

export default EmployeeList;
