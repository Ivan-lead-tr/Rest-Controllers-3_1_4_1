const BASE_URL = '/api';

function getCsrfToken() {
    const match = document.cookie.match(/(?:^|;\s*)XSRF-TOKEN=([^;]+)/);
    return match ? decodeURIComponent(match[1]) : null;
}

async function getAllUsers() {
    const response = await fetch(`${BASE_URL}/users`, {
        credentials: 'same-origin'
    });
    if (!response.ok) {
        throw new Error('Не удалось загрузить пользователей');
    }
    return response.json();
}

async function getAllRoles() {
    const response = await fetch(`${BASE_URL}/roles`, {
        credentials: 'same-origin'
    });
    if (!response.ok) {
        throw new Error('Не удалось загрузить роли');
    }
    return response.json();
}

async function createUser(userDto) {
    const response = await fetch(`${BASE_URL}/users`, {
        method: 'POST',
        credentials: 'same-origin',
        headers: {
            'Content-Type': 'application/json',
            'X-XSRF-TOKEN': getCsrfToken()
        },
        body: JSON.stringify(userDto)
    });
    if (!response.ok) {
        throw new Error('Не удалось создать пользователя');
    }
    return response.json();
}

async function updateUserProfile(userDto) {
    const response = await fetch(`${BASE_URL}/user/update`, {
        method: 'PUT',
        credentials: 'same-origin',
        headers: {
            'Content-Type': 'application/json',
            'X-XSRF-TOKEN': getCsrfToken()
        },
        body: JSON.stringify(userDto)
    });
    if (!response.ok) {
        throw new Error('Не удалось обновить профиль');
    }
    return response.json();
}

async function updateUser(id, userDto) {
    const token = getCsrfToken();
    console.log("ОТПРАВЛЯЕМЫЙ CSRF ТОКЕН:", token);
    const response = await fetch(`${BASE_URL}/users/${id}`, {

        method: 'PUT',
        credentials: 'same-origin',
        headers: {
            'Content-Type': 'application/json',
            'X-XSRF-TOKEN': getCsrfToken()
        },
        body: JSON.stringify(userDto)
    });
    if (!response.ok) {
        throw new Error('Не удалось обновить пользователя');
    }
    return response.json();
}

async function deleteUser(id) {
    const response = await fetch(`${BASE_URL}/users/${id}`, {
        method: 'DELETE',
        credentials: 'same-origin',
        headers: {
            'X-XSRF-TOKEN': getCsrfToken()
        },
    });
    if (!response.ok) {
        throw new Error('Не удалось удалить пользователя');
    }
}