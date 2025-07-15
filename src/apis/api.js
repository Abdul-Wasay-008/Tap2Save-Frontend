import AsyncStorage from "@react-native-async-storage/async-storage";

const BASE_URL = process.env.EXPO_PUBLIC_API;

// Generic api wrapper with api structure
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

// Public API Helpers

// Login the user after successful firebase authentication
export function onLoginUser(data) {
    return request('/user/on-login', {
        method: 'POST',
        body: JSON.stringify(data),
    });
}

/* Fetch the current Tap Day */
export async function getTapDay() {
    // ① read the UID that LoginScreen saved
    const firebaseUid = await AsyncStorage.getItem('firebaseUid');
    if (!firebaseUid) throw new Error('firebaseUid not found in storage');

    // ② send it in the custom header
    return request('/tap/day', {
        method: 'GET',
        headers: { 'x-firebase-uid': firebaseUid },
    });
}

/* Fetch full tap progress */
export function getTapProgress(firebaseUid) {
    return request('/tap/progress', {
        method: 'GET',
        headers: {
            'x-firebase-uid': firebaseUid,
        },
    });
}

// Send data from frontend to backend for stripe processing 
export const submitTapResult = async ({ firebaseUid, tapDay, tapsDone }) => {
    const res = await fetch(`${BASE_URL}/tap/submit`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            firebaseUid,
            tapDay,
            tapsDone,
            date: new Date().toISOString().split('T')[0],
        }),
    });

    return await res.json();
};

