{/* <Trash /> */}
import {Trash2,SquarePen} from 'lucide-react';
function EmployeeList({ employees, onEdit, onDelete }) {
  if (employees.length === 0) {
    return (
      <p className="text-center text-gray-500 mt-8">No employees found.</p>
    );
  }
  return (
    <div className="bg-white shadow-md rounded-lg overflow-hidden">
      <table className="min-w-full leading-normal">
        <thead className="bg-gray-100">
          <tr>
            <th className="px-5 py-3 border-b-2 border-gray-200 text-center text-xs font-semibold text-gray-600 uppercase tracking-wider">
              Name
            </th>
            <th className="px-5 py-3 border-b-2 border-gray-200 text-center text-xs font-semibold text-gray-600 uppercase tracking-wider">
              Email
            </th>
            <th className="px-5 py-3 border-b-2 border-gray-200 text-center text-xs font-semibold text-gray-600 uppercase tracking-wider">
              Position
            </th>
            <th className="px-5 py-3 border-b-2 border-gray-200 text-center text-xs font-semibold text-gray-600 uppercase tracking-wider">
              Actions
            </th>
          </tr>
        </thead>
        <tbody>
          {employees.map((employee) => (
            <tr key={employee.id} className="hover:bg-gray-50">
              <td className="px-5 py-4 text-center border-b border-gray-200 text-sm">
                {employee.name}
              </td>
              <td className="px-5 py-4 text-center border-b border-gray-200 text-sm">
                {employee.email}
              </td>
              <td className="px-5 py-4 text-center border-b border-gray-200 text-sm">
                {employee.position}
              </td>
              <td className="px-5 py-4 text-center border-b border-gray-200 text-sm">
                <button
                  onClick={() => onEdit(employee)}
                  className="text-blue-400 hover:text-blue-600 font-medium mr-4"
                >
                  {/* Edit
                   */}
                  <SquarePen size={20}/>
                </button>
                <button
                  onClick={() => onDelete(employee.id)}
                  className="text-red-400 hover:text-red-600 font-medium"
                >
                  <Trash2 size={20}/>
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
export default EmployeeList;