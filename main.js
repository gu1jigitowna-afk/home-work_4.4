const usersBlock = document.querySelector("#users");

async function getUsers() {
    try {
        const response = await fetch(
            "https://jsonplaceholder.typicode.com/users"
        );

        if (!response.ok) {
            throw new Error("Ошибка загрузки данных");
        }

        const users = await response.json();

        renderUsers(users);

    } catch (error) {
        console.error(error);
        usersBlock.innerHTML = `
            <h2 style="color:white;text-align:center;">
                ${error.message}
            </h2>
        `;
    }
}

function renderUsers(users) {
    usersBlock.innerHTML = "";

    users.forEach(user => {
        usersBlock.innerHTML += `
            <div class="card">
                <div class="top">
                    <h2>${user.name}</h2>
                    <p>@${user.username}</p>
                </div>

                <div class="info">
                    <p>
                        <span>Email:</span>
                        ${user.email}
                    </p>

                    <p>
                        <span>Phone:</span>
                        ${user.phone}
                    </p>

                    <p>
                        <span>Website:</span>
                        ${user.website}
                    </p>

                    <p>
                        <span>Company:</span>
                        ${user.company.name}
                    </p>

                    <p>
                        <span>City:</span>
                        ${user.address.city}
                    </p>
                </div>
            </div>
        `;
    });
}

getUsers();