import React, { useState } from 'react';
import './SortableTable.css';

const SortableTable = () => {
  // Predefined array of objects
  const initialData = [
    { name: 'John Doe', department: 'Engineering', salary: 75000 },
    { name: 'Jane Smith', department: 'Marketing', salary: 65000 },
    { name: 'Mike Johnson', department: 'Engineering', salary: 80000 },
    { name: 'Sarah Wilson', department: 'HR', salary: 55000 },
    { name: 'Tom Brown', department: 'Marketing', salary: 60000 },
    { name: 'Lisa Davis', department: 'Engineering', salary: 90000 },
    { name: 'Chris Lee', department: 'Finance', salary: 70000 },
    { name: 'Emma Taylor', department: 'HR', salary: 58000 }
  ];

  const [employees, setEmployees] = useState(initialData);
  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' });

  // Sort function
  const handleSort = (key) => {
    let direction = 'asc';
    
    // If clicking the same column, toggle direction
    if (sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }

    const sortedData = [...employees].sort((a, b) => {
      // Handle string comparison
      if (typeof a[key] === 'string') {
        return direction === 'asc' 
          ? a[key].localeCompare(b[key])
          : b[key].localeCompare(a[key]);
      } else {
        // Handle number comparison
        return direction === 'asc' 
          ? a[key] - b[key]
          : b[key] - a[key];
      }
    });

    setEmployees(sortedData);
    setSortConfig({ key, direction });
  };

  // Get sort indicator
  const getSortIndicator = (key) => {
    if (sortConfig.key !== key) return '↕️';
    return sortConfig.direction === 'asc' ? '↑' : '↓';
  };

  return (
    <div className="table-container">
      <h2>Employee Directory</h2>
      <table className="sortable-table">
        <thead>
          <tr>
            <th 
              className="table-header" 
              onClick={() => handleSort('name')}
            >
              Name <span className="sort-indicator">{getSortIndicator('name')}</span>
            </th>
            <th 
              className="table-header" 
              onClick={() => handleSort('department')}
            >
              Department <span className="sort-indicator">{getSortIndicator('department')}</span>
            </th>
            <th 
              className="table-header" 
              onClick={() => handleSort('salary')}
            >
              Salary <span className="sort-indicator">{getSortIndicator('salary')}</span>
            </th>
          </tr>
        </thead>
        <tbody>
          {employees.map((employee, index) => (
            <tr 
              key={index} 
              className={`table-row ${index % 2 === 0 ? 'even-row' : 'odd-row'}`}
            >
              <td className="table-cell">{employee.name}</td>
              <td className="table-cell">{employee.department}</td>
              <td className="table-cell">${employee.salary.toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default SortableTable;