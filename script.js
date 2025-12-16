const users = [
    { naam: "Chris", wachtwoord: "DeltionGeheim123!" },
    { naam: "Kevin", wachtwoord: "Deltion45678!!" },
    { naam: "Koos", wachtwoord: "DeltionX12345!" },
    { naam: "Marloes", wachtwoord: "DeltionY45678!" },
    { naam: "Ronald", wachtwoord: "DeltionZ12345!" }
];

const usersTable = document.getElementById('usersTable');
for (let i = 0; i < users.length; i++) {
    const user = users[i];
    const row = `
        <tr>
            <td>${user.naam}</td>
            <td onmouseover="this.textContent='${user.wachtwoord}'" 
                onmouseout="this.textContent='********'">
                ********
            </td>
        </tr>
    `;
    usersTable.innerHTML += row;
}

function checkUsername() {
    const username = document.getElementById('username');
    username.style.borderColor = username.value.length >= 2 ? '#ccc' : 'red';
}

function checkPassword() {
    const password = document.getElementById('password');
    const error = document.getElementById('passwordError');
    if (password.value.length < 10) {
        password.style.borderColor = 'red';
        error.textContent = "Wachtwoord moet minimaal 10 tekens bevatten";
    } else {
        password.style.borderColor = '#ccc';
        error.textContent = "";
    }
}

function submitForm() {
    const username = document.getElementById('username').value.trim();
    const password = document.getElementById('password').value;
    const loginMessage = document.getElementById('loginMessage');

    const user = users.find(u => u.naam === username && u.wachtwoord === password);

    if (user) {
        loginMessage.style.color = 'green';
        loginMessage.textContent = "Inloggen gelukt";
    } else {
        loginMessage.style.color = 'red';
        loginMessage.textContent = "Inloggen mislukt!";
    }

    return false;
}