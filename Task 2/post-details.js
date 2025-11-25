const urlParams = new URLSearchParams(window.location.search);
const postId = urlParams.get('postId');

const objectDiv = document.createElement('div');
objectDiv.id = 'details';
document.body.appendChild(objectDiv);

const postDiv = document.createElement('div');
postDiv.classList.add('post-details');

fetch(`https://jsonplaceholder.typicode.com/posts/${postId}`)
    .then(res => res.json())
    .then(
        post =>
        {
            const userIdP = document.createElement('p');
            userIdP.classList.add('post-item-user-id');
            userIdP.innerText = `${post.userId}`;

            const postIdI = document.createElement('p');
            postIdI.classList.add('post-item-id');
            postIdI.innerText = `Id: ${post.id}`;

            const postTitle = document.createElement('p');
            postTitle.classList.add('post-title');
            postTitle.innerText = `${post.title}`;

            const postBody = document.createElement('p');
            postBody.classList.add('post-body');
            postBody.innerText = `${post.body}`;

            const commentsDiv = document.createElement('div');
            commentsDiv.classList.add('comments');

            const commentTitle = document.createElement('p');
            commentTitle.classList.add('comment-title');
            commentTitle.innerText = `Comments: `;
            commentsDiv.appendChild(commentTitle);

            fetch(`https://jsonplaceholder.typicode.com/posts/${postId}/comments`)
                .then(res => res.json())
                .then(
                    comments =>
                    {
                        for (const comment of comments)
                        {
                            const commentDiv = document.createElement('div');
                            commentDiv.classList.add('comment-item');

                            const commentBody = document.createElement('p');
                            commentBody.classList.add('comment-item-body');
                            commentBody.innerText = `${comment.body}`;

                            commentDiv.append(commentBody);
                            commentsDiv.appendChild(commentDiv);
                        }
                        objectDiv.appendChild(commentsDiv);
                    })

            postDiv.append(userIdP, postIdI, postTitle, postBody, commentsDiv);
            objectDiv.appendChild(postDiv);
        });
