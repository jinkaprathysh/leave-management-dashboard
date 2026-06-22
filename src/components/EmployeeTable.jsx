import React from "react";

function EmployeeTable({ employees }) {
  return (
    <table
      border="1"
      width="100%"
      cellPadding="10"
      style={{
        borderCollapse: "collapse",
      }}
    >
      <thead>
        <tr>
          <th>Employee ID</th>
          <th>Name</th>
          <th>Email</th>
          <th>Department</th>
          <th>Designation</th>
          <th>Status</th>
        </tr>
      </thead>

      <tbody>
        {employees.map((emp, index) => (
          <tr key={index}>
            <td>{emp.employeeId}</td>

            <td>
              {emp.firstName} {emp.lastName}
            </td>

            <td>{emp.email}</td>

            <td>{emp.department}</td>

            <td>{emp.designation}</td>

            <td>{emp.status}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default EmployeeTable;
