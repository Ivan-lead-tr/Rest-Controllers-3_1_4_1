document.addEventListener("DOMContentLoaded", () => {
    const editModal = document.getElementById('editModal');
    const editForm = document.getElementById('edit-user-form');

    editModal.addEventListener('show.bs.modal', () => {
        const row = document.querySelector("table tbody tr");
        if (row) {
            document.getElementById('edit-id').value = row.cells[0].textContent.trim();
            document.getElementById('edit-id-hidden').value = row.cells[0].textContent.trim();
            document.getElementById('edit-firstName').value = row.cells[1].textContent.trim();
            document.getElementById('edit-lastName').value = row.cells[2].textContent.trim();
            document.getElementById('edit-email').value = row.cells[3].textContent.trim();
            document.getElementById('edit-age').value = row.cells[4].textContent.trim();
            document.getElementById('edit-password').value = "";
        }
    });

    editForm.addEventListener('submit', async (event) => {
        event.preventDefault();

        const userDto = {
            firstName: document.getElementById('edit-firstName').value,
            lastName: document.getElementById('edit-lastName').value,
            age: Number(document.getElementById('edit-age').value),
            email: document.getElementById('edit-email').value,
            password: document.getElementById('edit-password').value
        };

        try {
            const updatedUser = await updateUserProfile(userDto);
            updateUserRow(updatedUser);
            bootstrap.Modal.getInstance(editModal).hide();
        } catch (error) {
            console.error('Ошибка:', error);
            alert('Не удалось обновить профиль.');
        }
    });
});

function updateUserRow(user) {
    const row = document.querySelector("table tbody tr");
    if (!row) return;

    row.cells[1].textContent = user.firstName;
    row.cells[2].textContent = user.lastName;
    row.cells[3].textContent = user.email;
    row.cells[4].textContent = user.age;

    document.querySelector('.navbar span.text-white').textContent =
        `${user.email} Пользователь с ролью: ${user.roles[0].name}`;
}