import { api } from "../../../../config/axiosInstance"

export const createDepartmentApi = async (data) => {
    try {
        let res = await api.post('/departments/create', data)
        // return (res)
    } catch (error) {
        console.log('error in deparment api', error)
    }
}

export const getAllDepartments = async () => {
    try {
        let res = await api.get('/departments')
        console.log(res)
        return res.data
    } catch (error) {
        console.log('error in department creation', error)
    }
}