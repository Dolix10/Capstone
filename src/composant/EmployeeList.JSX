import React from 'react'
import EmployeeCard from './EmployeeCard'

export default function EmployeeList({ employees }) {
  if (!employees || employees.length === 0) {
    return <p>Aucun employé trouvé.</p>
  }

  return (
    <div className="employee-list">
      {employees.map((emp) => (
        <EmployeeCard key={emp.id} employee={emp} />
      ))}
    </div>
  )
}
