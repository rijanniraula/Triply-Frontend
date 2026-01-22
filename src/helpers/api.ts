const BASE_URL = import.meta.env.VITE_API_URL;

export const api = async ( {method = 'GET', url, header = {}, body = undefined} : {method: 'GET' | 'POST' | 'PUT' | 'DELETE', url: string, header?: any, body?: any}) => {
    const headers = {
        'Content-Type': 'application/json',
        ...header,
        Authorization: `Bearer ${localStorage.getItem('authToken')}`,
    }
    const response = await fetch(`${BASE_URL}${url}`, {
        method,
        headers,
        body: JSON.stringify(body),
    })
 
    return response.json()
}