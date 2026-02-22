import { env } from '@/env'
import axios from 'axios'

const instance = axios.create({
    baseURL: env.VITE_SERVER_URL
})

export default instance