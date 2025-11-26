const urlParams = new URLSearchParams(window.location.search);
const postId = urlParams.get('postId'); // take the post id parameter from the URL

const objectDiv = document.createElement('div'); // create a block with all details about post
// inclusive comments
objectDiv.id = 'details';
document.body.appendChild(objectDiv);

const postDiv = document.createElement('div'); // create a block with details about post
postDiv.classList.add('post-details');

fetch(`https://jsonplaceholder.typicode.com/posts/${postId}`) // take info about posts from site
    .then(res => res.json())
    .then(
        post =>
        {
            const userIdP = document.createElement('p'); // create a paragraph for user id
            userIdP.classList.add('post-item-user-id');
            userIdP.innerText = `${post.userId}`;

            const postIdI = document.createElement('p'); // create a paragraph for id post
            postIdI.classList.add('post-item-id');
            postIdI.innerText = `Id: ${post.id}`;

            const postTitle = document.createElement('p'); // create a paragraph for title poat
            postTitle.classList.add('post-title');
            postTitle.innerText = `${post.title}`;

            const postBody = document.createElement('p'); // create a paragraph for body post
            postBody.classList.add('post-body');
            postBody.innerText = `${post.body}`;

            const commentsDiv = document.createElement('div'); // create a block with comments to post
            commentsDiv.classList.add('comments');

            const commentTitle = document.createElement('p'); // create a paragraph for comment titlt
            commentTitle.classList.add('comment-title');
            commentTitle.innerText = `Comments: `;
            commentsDiv.appendChild(commentTitle); // add this paragraph to block with comments to post

            fetch(`https://jsonplaceholder.typicode.com/posts/${postId}/comments`) // take info about post comments from site
                .then(res => res.json())
                .then(
                    comments =>
                    {
                        for (const comment of comments)
                        {
                            const commentDiv = document.createElement('div'); // create a block
                            // with one comment
                            commentDiv.classList.add('comment-item');

                            const commentBody = document.createElement('p'); // create
                            // a paragraph for body comment
                            commentBody.classList.add('comment-item-body');
                            commentBody.innerText = `${comment.body}`;

                            commentDiv.append(commentBody); // add this paragraph to block for one comment
                            commentsDiv.appendChild(commentDiv); // add this block to block with all comments to post
                        }
                        objectDiv.appendChild(commentsDiv); // add thia block to block with all details about post
                    })

            postDiv.append(userIdP, postIdI, postTitle, postBody, commentsDiv); // add this paragraphs and block to block
            // with details about post
            objectDiv.appendChild(postDiv); // add this block to block with all details about post
        });
