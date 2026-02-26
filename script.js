function fetchUserProfile(userId) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
          if (Math.random() < 0.2) {
        reject(new Error('Failed to fetch comments'));
        return;
      }
      const user = {
        id: userId, name: "Alan", email: 'alan@alanmail.com', username: 'Alan_'
      };
      resolve(user);
    }, 1000);
  });
}

function fetchUserPosts(userId) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
const posts = [
  { postId: 1, userId: userId, title: 'This is a title', content: 'test' },
  { postId: 2, userId: userId, title: 'This is also a title', content: 'test2' },
  { postId: 3, userId: userId, title: 'I\'m a teapot', content: 'test3' }
];
      resolve(posts);
    }, 1500);
  });
}
function fetchPostComments(postId) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const comments = [
        {commentId: 1, postId: postId, username: 'Alex45', comment: 'Hi' },
        {commentId: 2, postId: postId, username: 'Matt91', comment: 'Hello Alex' }
      ];
      resolve(comments);
    }, 2000);
  });
}
async function fetchDataSequentially(userId) {
  console.log('Starting sequential fetch...');
  const startTime = Date.now();
let profileData = {}
let postsData = {}
let commentsData = {}
  try {
    await(fetchUserProfile(userId).then((message)=>  profileData = message));
    console.log("User profile retrieved");

    await(fetchUserPosts(userId).then((message)=>  postsData = message))
    console.log("Posts retrieved");

    for (let index = 0; index < 3; index++) {
        await(fetchPostComments(index).then((message)=>  commentsData = message));
    console.log("Comments retrieved for post " + index);
    }


    const endTime = Date.now();
    console.log(`Sequential fetch took ${endTime - startTime}ms`);


    console.log(profileData);
    console.log(postsData);
    console.log(commentsData);



  } catch (error) {
    console.error('Error in sequential fetch:', error.message);
  }
}
fetchDataSequentially();



async function fetchDataInParallel(userId) {
  console.log('Starting parallel fetch...');
  const startTime = Date.now();
  try {

    const [user, posts] = await Promise.all([fetchUserProfile(userId), fetchUserPosts(userId)])

    console.log('User and posts retrieved simultaneously');

    const comment = Promise.all(posts.map(fetchPostComments));

    const endTime = Date.now();
    console.log(`Parallel fetch took ${endTime - startTime}ms`);


    console.log(user, posts);
  comment.then((message) => {console.log(message);});

  } catch (error) {
    console.error('Error in parallel fetch:', error.message);
  }
}
async function fetchDataWithErrorHandling(userId) {
  try {
     await(fetchUserProfile(userId).then((message)=>  profileData = message));
    console.log("User profile retrieved");

    await(fetchUserPosts(userId).then((message)=>  postsData = message));
    console.log("Posts retrieved");

    for (let index = 0; index < 3; index++) {
        await(fetchPostComments(index).then((message)=>  commentsData = message));
    console.log("Comments retrieved for post " + index);
    }


    const endTime = Date.now();
    console.log(`Sequential fetch took ${endTime - startTime}ms`);


    console.log(profileData);
    console.log(postsData);
    console.log(commentsData);




  } catch (error) {
    console.error('Error: ', error);
     console.log(profileData);
    console.log(postsData);
    console.log(commentsData);

  }
}
async function getUserContent(userId) {
  console.log('=== Fetching all user content ===');

  try {
    // Step 1: Fetch user profile
    const user = await fetchUserProfile(userId);
    console.log('Step 1: User profile retrieved -', user.name);

    // Step 2: Fetch user's posts
    const posts = await fetchUserPosts(userId);
    // TODO: Complete this step
    console.log('Step 2: Posts retrieved -', '2');

    // Step 3: Fetch comments for all posts
    const comments = await fetchPostComments(1);
    console.log('Step 3: Comments retrieved');

    // Step 4: Combine all data into one object
let data = user+posts+comments;
    const allContent = {
      data
    };
    console.log(allContent)
    return allContent;

  } catch (error) {
    console.error('Failed to fetch user content:', error.message);
    throw error;
  }
}
function displayResults(data, container) {
container = "";
console.log(data)

}
document.getElementById('sequentialBtn').addEventListener('click', async () => {
  fetchDataSequentially(0);
});

document.getElementById('parallelBtn').addEventListener('click', async () => {
  fetchDataInParallel(0);
});