let objectDiv = document.createElement('div'); // create a block with all users
objectDiv.classList.add('users-grid');
document.body.appendChild(objectDiv);

fetch('https://jsonplaceholder.typicode.com/users') // take info about users from site
    .then(res => res.json())
    .then(
        userObj =>
        {
            const users = userObj;

            for (const user of users)
            {
                const userItem = document.createElement('div'); // create a block for one user
                userItem.classList.add('user-item');

                const userId =document.createElement('p'); // create a paragraph for id user
                userId.classList.add('user-id');
                userId. innerText = `${user.id}`;

                const userName =document.createElement('p'); // create a paragraph for name user
                userName.classList.add('user-name');
                userName. innerText = `${user.name}`;

                let buttonMI = document.createElement('button'); // create a button to navigate
                // to another page of the website to view detailed information about the user.
                buttonMI.classList.add('buttonMI');
                buttonMI.innerText = `More info`;
                buttonMI.addEventListener('click', (ev) =>
                {
                    window.location.href = `user-details.html?id=${user.id}`; // go to other page
                });

                userItem.append(userId, userName, buttonMI); // add this all created paragraphs and button to block for one user
                objectDiv.appendChild(userItem); // add this created user to block with all users

            }
        }
    )