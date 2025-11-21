const urlParams = new URLSearchParams(window.location.search);
const userId = urlParams.get('id');

const objectDiv = document.createElement('infoDiv');
objectDiv.id = 'info';
document.body.appendChild(objectDiv);

const infoDiv = document.createElement('div');
infoDiv.classList.add('user-info');

fetch(`https://jsonplaceholder.typicode.com/users/${userId}`)
    .then(res => res.json())
    .then(
        user =>
        {
            const userIdD = document.createElement('p');
            userIdD.classList.add('user-id')
            userIdD.innerText = `Id: ${user.id}`;

            const userName = document.createElement('p');
            userName.classList.add('user-name');
            userName.innerText = `Name: ${user.name}`;

            const userUsername = document.createElement('p');
            userUsername.classList.add('user-username');
            userUsername.innerText = `Username: ${user.username}`;

            const userEmail = document.createElement('p');
            userEmail.classList.add('user-email');
            userEmail.innerText = `Email: ${user.email}`;

            const userAddress = document.createElement('p');
            userAddress.classList.add('user-address');
            userAddress.innerText = `Address: ${user.address.street}, ${user.address.suite}, 
            ${user.address.city}, ${user.address.zipcode},
            Geo: ${user.address.geo.lat}, ${user.address.geo.lng}`;

            const userPhone = document.createElement('p');
            userPhone.classList.add('user-phone');
            userPhone.innerText = `Phone: ${user.phone}`;

            const userWebsite = document.createElement('p');
            userWebsite.classList.add('user-website');
            userWebsite.innerText = `Website: ${user.website}`;

            const userCompany = document.createElement('p');
            userCompany.classList.add('user-company');
            userCompany.innerText = `Company: ${user.company.name}, 
            ${user.company.catchPhrase}, 
            ${user.company.bs}`;

            const buttonPost = document.createElement('button');
            buttonPost.classList.add('buttonPost');
            buttonPost.innerText = `Posts of current user`;

            buttonPost.addEventListener('click', () =>
            {

                if (buttonPost.dataset.loaded === 'true')
                {
                    return;
                }

                buttonPost.dataset.loaded = 'true';

                const postsDiv = document.createElement('div');
                postsDiv.classList.add('posts');

                fetch(`https://jsonplaceholder.typicode.com/users/${userId}/posts`)
                    .then(res => res.json())
                    .then(
                        posts =>
                        {
                        for (const post of posts)
                        {
                            const postDiv = document.createElement('div');
                            postDiv.classList.add('post-item');

                            const postTitle = document.createElement('p');
                            postTitle.classList.add('post-title');
                            postTitle.innerText = `Title post: ${post.title}`;

                            const buttonDet = document.createElement('button');
                            buttonDet.classList.add('buttonDet');
                            buttonDet.innerText = `Post details`;

                            buttonDet.addEventListener('click', () =>
                            {
                                window.location.href = `post-details.html?postId=${post.id}`;
                            });

                            postDiv.append(postTitle, buttonDet);
                            postsDiv.appendChild(postDiv);
                        }

                        objectDiv.appendChild(postsDiv);
                    });
            });

            infoDiv.append(userIdD, userName, userUsername, userEmail, userAddress, userPhone, userWebsite, userCompany,
                buttonPost);
            objectDiv.appendChild(infoDiv);
    });
