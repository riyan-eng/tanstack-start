import { env } from '@/env'
import axios from 'axios'

const instance = axios.create({
    baseURL: env.VITE_SERVER_URL
})

instance.interceptors.request.use(
    (config) => {
        // 1. Ambil token dari storage
        const token = localStorage.getItem('access_token');
        // 2. Jika token ada, masukkan ke header Authorization
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }else if (window.location.pathname !== '/auth/login'){
            window.location.href = '/auth/login';
        }

        return config;
    },
    (error) => {
        // Tangani error sebelum request dikirim
        return Promise.reject(error);
    }
);

instance.interceptors.response.use(
    (response) => response,
    async (error) => {
        const originalRequest = error.config;

        // Cek jika error 401 dan pastikan kita belum mencoba refresh sebelumnya (cegah loop)
        if (error.response?.status === 401 && !originalRequest._retry) {
            originalRequest._retry = true; // Tandai request ini sudah dicoba di-refresh

            try {
                const refreshToken = localStorage.getItem('refresh_token');
                
                if (!refreshToken) {
                    throw new Error("No refresh token available");
                }

                // Panggil API refresh token (Gunakan axios standar, bukan 'instance' agar tidak intercept loop)
                const res = await axios.post(`${env.VITE_SERVER_URL}/auth/refresh`, {
                    token: refreshToken
                });

                if (res.status === 200) {
                    const { access_token, refresh_token } = res.data.data;

                    // 1. Simpan token baru
                    localStorage.setItem('access_token', access_token);
                    localStorage.setItem('refresh_token', refresh_token);

                    // 2. Update header Authorization di request yang gagal tadi
                    originalRequest.headers.Authorization = `Bearer ${access_token}`;

                    // 3. Eksekusi ulang request yang gagal tadi (Retry)
                    return instance(originalRequest);
                }
            } catch (refreshError) {
                // Jika refresh token juga gagal/expired, barulah logout paksa
                localStorage.clear();
                if (window.location.pathname !== '/auth/login') {
                    window.location.href = '/auth/login';
                }
                return Promise.reject(refreshError);
            }
        }

        return Promise.reject(error);
    }
);

export default instance