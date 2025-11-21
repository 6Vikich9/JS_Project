let objectDiv = document.createElement('object');
document.body.appendChild(objectDiv);
fetch('https://jsonplaceholder.typicode.com/users')
    .then(res => res.json())
    .then(
        userObj =>
        {
            const users = userObj;

            for (const user of users)
            {
                const userItem = document.createElement('div');
                userItem.classList.add('user-item');

                const userId =document.createElement('p');
                userId.classList.add('user-id');
                userId. innerText = `Id: ${user.id}`;

                const userName =document.createElement('p');
                userName.classList.add('user-name');
                userName. innerText = `Name: ${user.name}`;

                let buttonMI = document.createElement('button');
                buttonMI.classList.add('buttonMI');
                buttonMI.innerText = `More info`;
                buttonMI.addEventListener('click', (ev) =>
                {
                    window.location.href = `user-details.html?id=${user.id}`;
                });

                userItem.append(userId, userName, buttonMI);
                objectDiv.appendChild(document.createElement('br'));
                objectDiv.appendChild(userItem);

            }
        }
    )