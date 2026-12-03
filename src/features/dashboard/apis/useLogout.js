import { api } from "../../../config/axiosInstance";
const onUserLogout = async () => {
    try {
        let res = await api.post('/auth/logout')

        return res;
    } catch (error) {
        console.log('api error in logout', error)
    }
}
export default onUserLogout;