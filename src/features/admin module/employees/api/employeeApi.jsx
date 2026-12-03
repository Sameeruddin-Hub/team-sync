import { api } from "../../../../config/axiosInstance"

export let getAllEmployees = async ({ search, page = 1, limit = 20, role = '', status = 'active', deparment = '' }) => {
    try {

        let res = await api.get(`/employee?page=${page}&limit=${limit}&search=${search}&role=${role}&department=${deparment}&status=${status}`)

        console.log(res.data.data.employees)
        return res.data.data
    } catch (error) {
        console.log(error, 'error in all employee api')
    }
}
export let createEmployee = async () => {
    try {
        let res = await api.post('/employee/create', data);
        return res.data.data

    } catch (error) {
        console.log('error in create employee api')
    }
}

export let updateEmployee = async (empId, data) => {
    try {
        let res = await api.patch(`/employee/update/:${empId}`)
        return res

    } catch (error) {
        console.log('error in update employee api', error)
    }
}