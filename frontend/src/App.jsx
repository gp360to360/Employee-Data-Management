// const { useState, useEffect, useMemo } = React
import { useState, useEffect, useMemo } from "react";
import EmployeeList from "./component/employeeList";
// import EmployeeModal from "./component/employeeModal";
 import { ToastContainer, toast } from 'react-toastify';
import EmployeeModal from "./component/employeeModel";
const API_URL = "http://localhost:3000/employee";

// Main Application Component
function App() {
  const [employees, setEmployees] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingEmployee, setEditingEmployee] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  const fetchEmployees = async () => {
    try {
      setIsLoading(true);
      const response = await fetch(API_URL);
      if (!response.ok) {
        throw new Error("Failed to fetch data");
      }
      const data = await response.json();
      setEmployees(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  const handleAdd = () => {
    setEditingEmployee(null);
    setIsModalOpen(true);
  };

  const handleEdit = (employee) => {
    setEditingEmployee(employee);
    setIsModalOpen(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this employee?")) {
      try {
        const response = await fetch(`${API_URL}/${id}`, { method: "DELETE" });
        if (!response.ok) {
          throw new Error("Failed to delete employee");
        }
        fetchEmployees(); // Refresh the list
      } catch (err) {
        setError(err.message);
      }
    }
  };

  const handleSave = () => {
    fetchEmployees();
    setIsModalOpen(false);
  };

  const filteredEmployees = useMemo(
    () =>
      employees.filter((emp) =>
        emp.name.toLowerCase().includes(searchTerm.toLowerCase())
      ),
    [employees, searchTerm]
  );

  return (
    <div className="container mx-auto p-4 md:p-8">
      <header className="flex flex-col md:flex-row justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-4 md:mb-0">
          Employee Management
        </h1>
        <button
          onClick={handleAdd}
          className="w-full md:w-auto bg-blue-500 text-white font-semibold py-2 px-4 rounded-lg shadow-md hover:bg-blue-700 transition-colors"
        >
          Add New Employee
        </button>
      </header>

      <div className="mb-6">
        <input
          type="text"
          placeholder="Search by name..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        
      </div>

      {isLoading && (
        <p className="text-center text-gray-500">Loading employees...</p>
      )}
      {error && <p className="text-center text-red-500">Error: {error}</p>}

      {!isLoading && !error && (
        <EmployeeList
          employees={filteredEmployees}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      )}

      {isModalOpen && (
        <EmployeeModal
          employee={editingEmployee}
          onClose={() => setIsModalOpen(false)}
          onSave={handleSave}
        />
      )}
      <ToastContainer position="top-right" autoClose={3000} />
    </div>
    
  );
}
export default App;
