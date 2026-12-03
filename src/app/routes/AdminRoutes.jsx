import Employee from "../../features/admin module/employees/ui/pages/Employee";
import Department from '../../features/admin module/departments/ui/pages/Department'
import Task from "../../features/admin module/tasks/ui/pages/Task";
import Document from "../../features/admin module/documents/ui/pages/Document";
import AddEmployee from "../../features/admin module/employees/ui/pages/AddEmployee";
import AllDepartments from "../../features/admin module/departments/ui/pages/AllDepartments";

export let AdminRoutes = [
    {
        path: '/home/employee',
        element: <Employee />,

    },
    {
        path: '/home/add-employee',
        element: <AddEmployee />
    },
    {
        path: '/home/deparment',
        element: <Department />
    },
    {
        path: '/home/task',
        element: <Task />
    },
    {
        path: '/home/document',
        element: <Document />
    },
    {
        path: '/home/all-departments',
        element: <AllDepartments />
    },
]