//page register
function register() {
    const name = document.getElementById('regName').value;
    const email = document.getElementById('regEmail').value;
    const password = document.getElementById('regPassword').value;

    if (!name || !email || !password) {
        alert('Semua field harus diisi!');
        return;
    }

    localStorage.setItem('userName', name);
    localStorage.setItem('userEmail', email);

    window.location.href = 'login.html';
}

//page window
function loadProfile() {
    const nameEl = document.getElementById('displayName');
    const emailEl = document.getElementById('displayEmail');
    if (nameEl) nameEl.textContent = localStorage.getItem('userName') || 'Nama';
    if (emailEl) emailEl.textContent = localStorage.getItem('userEmail') || '@email';
    loadPosts();
}

//logout
function logout() {
    localStorage.removeItem('userName');
    localStorage.removeItem('userEmail');
    window.location.href = 'login.html';
}

loadProfile();


//post
function loadPosts() {
    const posts = JSON.parse(localStorage.getItem('posts')) || [];
    const feed = document.getElementById('feed-list');
    if (!feed) return;

    feed.innerHTML = '';

    posts.forEach(post => {
        feed.innerHTML = renderPost(post) + feed.innerHTML; // terbaru di atas
    });
}


//load post
function renderPost(post) {
    return `
        <div class="card p-3 mb-3">
            <div>
                <strong>${post.name}</strong>
                <span class="text-secondary">@${post.email}</span>
                <small class="text-secondary">• ${post.timestamp}</small>
            </div>
            <p class="mt-2 mb-2">${post.content}</p>
            <div class="d-flex gap-3 text-secondary small">
                <span><i class="fa-solid fa-fire me-1"></i>0</span>
                <span><i class="fa-solid fa-comment me-1"></i>0 Balasan</span>
                <span><i class="fa-solid fa-link me-1"></i>Bagikan</span>
            </div>
        </div>
    `;
}


//post form
function kirimPost() {
    const textarea = document.getElementById('postContent');
    const content = textarea.value.trim();

    if (!content) {
        alert('Postingan tidak boleh kosong!');
        return;
    }

    const posts = JSON.parse(localStorage.getItem('posts')) || [];

    const newPost = {
        name: localStorage.getItem('userName') || 'Anonim',
        email: localStorage.getItem('userEmail') || 'anonim',
        content: content,
        timestamp: new Date().toLocaleString('id-ID')
    };

    posts.unshift(newPost); // tambah di awal array
    localStorage.setItem('posts', JSON.stringify(posts));

    textarea.value = '';
    loadPosts();
}

