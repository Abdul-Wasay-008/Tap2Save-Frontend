const BASE_URL = process.env.EXPO_PUBLIC_API; 

async function request(endpoint, options = {}) {
    const res = await fetch(`${BASE_URL}${endpoint}`, {
        headers: {
            'Content-Type': 'application/json',
            ...(options.headers || {})
        },
        ...options,
    });

    if (!res.ok) {
        const msg = await res.text();
        throw new Error(`${res.status} - ${msg}`);
    }

    return res.json();
}

export function onLoginUser(data) {
    return request('/user/on-login', {
        method: 'POST',
        body: JSON.stringify(data),
    });
}
