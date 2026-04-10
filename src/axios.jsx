import axios from "axios"

const client = axios.create({
    baseURL: `${import.meta.env.VITE_API_BASE_URL}`,
    withCredentials: true,
    headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
    }
})

client.interceptors.request.use(async (config) => {
    if (config.method === 'get' && config.url === '/sanctum/csrf-cookie') {
        return config
    }

    try {
        await client.get('/sanctum/csrf-cookie')
        const csrfToken = getCookie('XSRF-TOKEN')
        if (csrfToken) {
            config.headers['X-XSRF-TOKEN'] = decodeURIComponent(csrfToken)
        }
    } catch (error) {
        console.error('CSRF token error:', error);
    }
}, error => Promise.reject(error))

function getCookie(name){
    const value = `; ${document.cookie}`
    const parts = value.split(`; ${name}=`)
    if(parts.length === 2) return parts.pop().split(';').shift()
}

export default client