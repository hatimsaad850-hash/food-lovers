// Helper to create avatar initials
function getInitials(name) {
  return name.split(' ').map(n => n[0]).join('').slice(0,2).toUpperCase();
}

// Dummy user data
const currentUser = {
  name: "Gamer7"
};

// Initial dummy posts
let posts = [
  {
    id: 1,
    author: "RustMaster",
    content: "Always upgrade your base walls to stone before the first night!",
    likes: 12,
    likedByUser: false,
    timestamp: Date.now() - 3600000
  },
  {
    id: 2,
    author: "SurvivorX",
    content: "Use the bow early game to stay quiet and avoid attention.",
    likes: 7,
    likedByUser: false,
    timestamp: Date.now() - 1800000
  },
  {
    id: 3,
    author: "SneakySnake",
    content: "Crouch-walking near enemy bases reduces your chances of detection.",
    likes: 15,
    likedByUser: false,
    timestamp: Date.now() - 900000
  }
];

const postsFeed = document.getElementById('posts-feed');
const postForm = document.getElementById('new-post-form');
const postText = document.getElementById('post-text');

function timeAgo(timestamp) {
  const diff = Date.now() - timestamp;
  if (diff < 60000) return 'Just now';
  if (diff < 3600000) return Math.floor(diff/60000) + 'm ago';
  if (diff < 86400000) return Math.floor(diff/3600000) + 'h ago';
  return Math.floor(diff/86400000) + 'd ago';
}

function renderPosts() {
  postsFeed.innerHTML = '';
  posts.slice().reverse().forEach(post => {
    const postEl = document.createElement('article');
    postEl.className = 'post';
    postEl.setAttribute('tabindex', '0');
    postEl.innerHTML = `
      <div class="avatar" aria-hidden="true">${getInitials(post.author)}</div>
      <div class="post-content">
        <div class="post-header">${post.author} • <small style="color:#888; font-weight:400;">${timeAgo(post.timestamp)}</small></div>
        <div class="post-text">${sanitize(post.content)}</div>
        <div class="post-footer">
          <button aria-label="Like tip" class="like-btn ${post.likedByUser ? 'liked' : ''}" data-id="${post.id}">
            <svg viewBox="0 0 24 24"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42
            3 7.5 3c1.74 0 3.41 0.81 4.5 2.09C13.09 3.81 14.76 3 16.5
            3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55
            11.54L12 21.35z"/></svg>
            <span class="like-count">${post.likes}</span>
          </button>
        </div>
      </div>
    `;
    postsFeed.appendChild(postEl);
  });
}

// Simple sanitize for user input (escape < > &)
function sanitize(str) {
  return str.replace(/[&<>"']/g, function(m) {
    return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m];
  });
}

// Handle likes
postsFeed.addEventListener('click', e => {
  if (e.target.closest('.like-btn')) {
    const btn = e.target.closest('.like-btn');
    const id = parseInt(btn.dataset.id);
    const post = posts.find(p => p.id === id);
    if (!post) return;
    post.likedByUser = !post.likedByUser;
    post.likes += post.likedByUser ? 1 : -1;
    renderPosts();
  }
});

// Handle new post submit
postForm.addEventListener('submit', e => {
  e.preventDefault();
  const content = postText.value.trim();
  if (!content) return;
  posts.push({
    id: Date.now(),
    author: currentUser.name,
    content,
    likes: 0,
    likedByUser: false,
    timestamp: Date.now()
  });
  postText.value = '';
  renderPosts();
  // Focus last post for accessibility
  setTimeout(() => {
    const lastPost = postsFeed.querySelector('article');
    if (lastPost) lastPost.focus();
  }, 100);
});

renderPosts();
