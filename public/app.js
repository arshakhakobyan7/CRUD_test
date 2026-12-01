const form = document.getElementById("user-form");
const emailInput = document.getElementById("email");
const nameInput = document.getElementById("name");
const passwordInput = document.getElementById("password");
const table = document.getElementById("users-table");
const findForm = document.getElementById("find-form");
const findIdInput = document.getElementById("find-id");
const findResult = document.getElementById("find-result");



async function createUser(event) {
    event.preventDefault();

    const response = await fetch("/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            email: emailInput.value,
            name: nameInput.value,
            password: passwordInput.value,
        }),
    });

    if (response.ok) {
        form.reset();
        loadUsers();
    } else {
        const error = await response.json();
        alert(error.message);
    }
}



async function loadUsers() {
    const response = await fetch("/users");
    const users = await response.json();

    table.innerHTML = "";

    for (const user of users) {
        const row = document.createElement("tr");

        addCell(row, user.id);
        addCell(row, user.email);
        addCell(row, user.name);

        const actions = document.createElement("td");

        const editButton = document.createElement("button");
        editButton.textContent = "Edit";
        editButton.onclick = () => editUser(user);
        actions.appendChild(editButton);

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.onclick = () => deleteUser(user.id);
        actions.appendChild(deleteButton);

        row.appendChild(actions);
        table.appendChild(row);
    }
}

function addCell(row, text) {
    const cell = document.createElement("td");
    cell.textContent = text;
    row.appendChild(cell);
}


async function findUser(event) {
    event.preventDefault();

    const response = await fetch("/users/" + findIdInput.value);
    const data = await response.json();

    if (response.ok) {
        findResult.textContent = `ID: ${data.id} | Email: ${data.email} | Name: ${data.name || "-"}`;
    } else {
        findResult.textContent = data.message;
    }
}


async function editUser(user) {
    const email = prompt("New email:", user.email);
    const name = prompt("New name:", user.name || "");

    if (email === null || name === null) {
        return;
    }

    const response = await fetch("/users/" + user.id, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            email: email,
            name: name,
        }),
    });

    if (response.ok) {
        loadUsers();
    } else {
        const error = await response.json();
        alert(error.message);
    }
}



async function deleteUser(id) {
    if (!confirm("Delete this user?")) {
        return;
    }

    await fetch("/users/" + id, { method: "DELETE" });
    loadUsers();
}


form.addEventListener("submit", createUser);
findForm.addEventListener("submit", findUser);
loadUsers();
