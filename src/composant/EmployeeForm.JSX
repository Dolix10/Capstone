import React, { useState } from 'react'

export default function EmployeeForm({ onAddEmployee }) {
  const [name, setName] = useState('')
  const [position, setPosition] = useState('')
  const [department, setDepartment] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    

    onAddEmployee({ name: name.trim(), position: position.trim(), department: department.trim() })

    setName('')
    setPosition('')
    setDepartment('')
  }

  return (
    <form className="employee-form" onSubmit={handleSubmit}>
      <div className="form-row">
        <label htmlFor="name">Nom</label>
        <input id="name" value={name} onChange={(e) => setName(e.target.value)} />
      </div>

      <div className="form-row">
        <label htmlFor="position">Poste</label>
        <input id="position" value={position} onChange={(e) => setPosition(e.target.value)} />
      </div>

      <div className="form-row">
        <label htmlFor="department">Département</label>
        <input id="department" value={department} onChange={(e) => setDepartment(e.target.value)} />
      </div>

      <div className="form-row">
        <button type="submit">Ajouter</button>
      </div>
    </form>
  )
}
