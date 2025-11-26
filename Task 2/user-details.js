const urlParams = new URLSearchParams(window.location.search);
const userId = urlParams.get('id'); // take the id parameter from the URL

const objectDiv = document.createElement('div'); // create a block with all info about user
objectDiv.id = 'info';
document.body.appendChild(objectDiv);

const infoDiv = document.createElement('div'); // create a block with info about user
infoDiv.classList.add('user-info');

fetch(`https://jsonplaceholder.typicode.com/users/${userId}`) // take info about users from site
    .then(res => res.json())
    .then(
        user =>
        {
            const userIdD = document.createElement('p'); // create a paragraph for id user
            userIdD.classList.add('user-id')
            userIdD.innerText = `${user.id}`;

            const userName = document.createElement('p'); // create a paragraph for name user
            userName.classList.add('user-name');
            userName.innerText = `${user.name}`;

            const userUsername = document.createElement('p'); // create a paragraph for username user
            userUsername.classList.add('user-username');
            userUsername.innerText = `Username: ${user.username}`;

            const userEmail = document.createElement('p'); // create a paragraph for emIL user
            userEmail.classList.add('user-email');
            userEmail.innerText = `Email: ${user.email}`;

            const userAddress = document.createElement('p'); // create a paragraph for address
            // and geo user
            userAddress.classList.add('user-address');
            userAddress.innerText = `Address: ${user.address.street}, ${user.address.suite}, 
            ${user.address.city}, ${user.address.zipcode},
            Geo: ${user.address.geo.lat}, ${user.address.geo.lng}`;

            const userPhone = document.createElement('p'); // create a paragraph for phone user
            userPhone.classList.add('user-phone');
            userPhone.innerText = `Phone: ${user.phone}`;

            const userWebsite = document.createElement('p'); // create a paragraph for website user
            userWebsite.classList.add('user-website');
            userWebsite.innerText = `Website: ${user.website}`;

            const userCompany = document.createElement('p'); // create a paragraph for company user
            userCompany.classList.add('user-company');
            userCompany.innerText = `Company: ${user.company.name}, 
            ${user.company.catchPhrase}, 
            ${user.company.bs}`;

            const buttonPost = document.createElement('button'); // create a button to display posts
            // of current user
            buttonPost.classList.add('buttonPost');
            buttonPost.innerText = `Posts of current user`;

            buttonPost.addEventListener('click', () =>
            {

                if (buttonPost.dataset.loaded === 'true') // checking whether the information is output
                {
                    return;
                }

                buttonPost.dataset.loaded = 'true';

                const postsDiv = document.createElement('div'); // create a block with all user posts
                postsDiv.classList.add('posts');

                fetch(`https://jsonplaceholder.typicode.com/users/${userId}/posts`) // take info about posts from site
                    .then(res => res.json())
                    .then(
                        posts =>
                        {
                        for (const post of posts)
                        {
                            const postDiv = document.createElement('div'); // create a block for
                            // one post
                            postDiv.classList.add('post-item');

                            const postTitle = document.createElement('p'); // create a paragraph
                            // for title post
                            postTitle.classList.add('post-title');
                            postTitle.innerText = `${post.title}`;

                            const buttonDet = document.createElement('button'); // create a button
                            // to navigate to another page of the website to view detailed information about post.
                            buttonDet.classList.add('buttonDet');
                            buttonDet.innerText = `Post details`;

                            buttonDet.addEventListener('click', () =>
                            {
                                window.location.href = `post-details.html?postId=${post.id}`; // go to other page
                            });

                            postDiv.append(postTitle, buttonDet); // add this paragraph and button to block for one post
                            postsDiv.appendChild(postDiv); // add this block to block with all user posts
                        }

                        objectDiv.appendChild(postsDiv); // add this block with all posts to block with all info
                    });
            });

            infoDiv.append(userIdD, userName, userUsername, userEmail, userAddress, userPhone, userWebsite, userCompany); //
            // add this all created paragraphs and button to block with info about user
            objectDiv.appendChild(infoDiv); // add this block to block with ALL info about user
            objectDiv.appendChild(buttonPost); // add button to block with ALL info about user
    });
