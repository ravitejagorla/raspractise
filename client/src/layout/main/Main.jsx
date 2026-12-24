import { NavLink } from 'react-router-dom';
import mainStyles from './Main.module.css';
import { useEffect, useState } from 'react';
import { getEmployees } from '../../api/empApi';

export const Main = () => {
    const [data, setData] = useState([]);
    useEffect(() => {
        getEmployees().then(res => {
            setData(res.data.data);
        });
    }, []);

    return (
        <main className="flex-1">
            <section className="mx-auto max-w-7xl px-6 py-8">
                <h1 className="text-3xl font-bold text-gray-900">My App</h1>
                <p className="mt-4 text-lg text-gray-600">
                    Welcome to my app! This is the main content area.
                </p>
            </section>
            <section className="mx-auto max-w-7xl px-6 py-8">
                <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                    <h2 className="text-2xl font-semibold text-gray-800">Employees</h2>
                    <div className="flex flex-col gap-3 sm:flex-row">
                        <form className="flex">
                            <input type="search" placeholder="Search employees..." className={mainStyles.searchInput} />
                            <button type="submit" className={mainStyles.searchButton}>Search</button>
                        </form>
                        <NavLink to="/employees/create" className={mainStyles.addButton}>+ Add Employee</NavLink>
                    </div>
                </div>
                <div className="overflow-x-auto rounded-lg border border-gray-200 shadow-sm">
                    <table className="min-w-full divide-y divide-gray-200">
                        <thead className={mainStyles.tableHeader}>
                            <tr>
                                <th>S.No.</th>
                                <th>Name</th>
                                <th>Email</th>
                                <th>Phone</th>
                                <th>Salary</th>
                                <th>Address</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200 bg-white">
                            {data.length === 0 && (
                                <tr>
                                    <td colSpan="7" className="py-10 text-center text-gray-500">
                                        No employees found.
                                    </td>
                                </tr>
                            )}
                            {data.map((employee, index) => (
                                <tr key={employee._id}>
                                    <td>{index + 1}</td>
                                    <td>{employee.name}</td>
                                    <td>{employee.email}</td>
                                    <td>{employee.phone}</td>
                                    <td>${employee.salary.toFixed(2)}</td>
                                    <td>{employee.address}</td>
                                    <td>
                                        <NavLink to={`/employees/${employee.id}`} className="text-blue-500 hover:text-blue-700">
                                            View
                                        </NavLink>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </section>
        </main>
    );
};