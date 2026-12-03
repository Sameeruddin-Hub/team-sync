import axios from 'axios'

export const api = axios.create({
    baseURL: 'https://team-sync-backend-n78w.onrender.com/api',
    withCredentials: true,
})

axios.interceptors.response.use(
    (response) => response,
    async (error) => {
        let originalReq = error.config;

        if (error.response.status === 401 && !originalReq._retry) {
            originalReq._retry = true;
            try {
                await api.get('/auth/get-accessToken')
                return api(originalReq)
            } catch (error) {
                window.location.href = '/';
                return Promise.reject(error)
            }
        }
    }
)
//  this will catch the error of 'auth/me' api function which is coming from
// AppRoutes ---> interceptor will catch the error and from the refresh token it will call the
// auth/me api again and sets the accestoken in the redux