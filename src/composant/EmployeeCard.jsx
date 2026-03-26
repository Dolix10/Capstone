import React from 'react'

 function EmployeeCard({ employee }) {
  return (
    <div className="employee-card">
      <div className="employee-top">
        <h3 className="employee-name">{employee.name}</h3>
        <span className={`status ${employee.status === 'Active' ? 'active' : 'inactive'}`}>
          {employee.status}
        </span>
      </div>
      <div className="employee-details">
        <p><strong>Poste:</strong> {employee.position}</p>
        <p><strong>Département:</strong> {employee.department}</p>
      </div>
    </div>
 )
}

export default EmployeeCard
