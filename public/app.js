const API_BASE = 'http://localhost:3000/api/v1';

// Show specific section
function showSection(sectionId) {
    const sections = document.querySelectorAll('.section');
    sections.forEach(section => section.classList.add('hidden'));
    document.getElementById(sectionId).classList.remove('hidden');
}

// User Form Submission
document.getElementById('userForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = document.getElementById('userName').value;
    const email = document.getElementById('userEmail').value;
    const password = document.getElementById('userPassword').value;
    const role = document.getElementById('userRole').value;

    const endpoint = role.toLowerCase() === 'admin' ? 'admin/create' :
                     role.toLowerCase() === 'alumni' ? 'alumni/create' : 'student/create';

    try {
        const response = await fetch(`${API_BASE}/${endpoint}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name, email, password })
        });
        const data = await response.json();
        alert(data.message || 'User created successfully');
    } catch (error) {
        alert('Error creating user');
    }
});

// Load All Users
async function loadUsers() {
    try {
        const response = await fetch(`${API_BASE}/user/get`);
        const data = await response.json();
        const usersList = document.getElementById('usersList');
        usersList.innerHTML = data.users.map(user => `
            <div class="item">
                <p><strong>Name:</strong> ${user.name}</p>
                <p><strong>Email:</strong> ${user.email}</p>
                <p><strong>Role:</strong> ${user.role}</p>
            </div>
        `).join('');
    } catch (error) {
        alert('Error loading users');
    }
}

// Company Form Submission
document.getElementById('companyForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = document.getElementById('companyName').value;
    const location = document.getElementById('companyLocation').value;
    const industry = document.getElementById('companyIndustry').value;
    const email = document.getElementById('companyEmail').value;
    const adminEmail = document.getElementById('adminEmail').value;

    try {
        const response = await fetch(`${API_BASE}/company/create`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name, location, industry, email, email: adminEmail })
        });
        const data = await response.json();
        alert(data.message || 'Company created successfully');
    } catch (error) {
        alert('Error creating company');
    }
});

// Load All Companies
async function loadCompanies() {
    try {
        const response = await fetch(`${API_BASE}/company/get`);
        const data = await response.json();
        const companiesList = document.getElementById('companiesList');
        companiesList.innerHTML = data.companies.map(company => `
            <div class="item">
                <p><strong>Name:</strong> ${company.name}</p>
                <p><strong>Location:</strong> ${company.location || 'N/A'}</p>
                <p><strong>Industry:</strong> ${company.industry || 'N/A'}</p>
                <p><strong>Email:</strong> ${company.email}</p>
                <p><strong>Reviews:</strong> ${company.reviews.length}</p>
            </div>
        `).join('');
    } catch (error) {
        alert('Error loading companies');
    }
}

// Review Form Submission
document.getElementById('reviewForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const company = document.getElementById('reviewCompany').value;
    const email = document.getElementById('reviewEmail').value;
    const reviews = document.getElementById('reviewText').value;

    try {
        const response = await fetch(`${API_BASE}/review/create`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ company, email, reviews })
        });
        const data = await response.json();
        alert('Review created successfully');
    } catch (error) {
        alert('Error creating review');
    }
});

// Load All Reviews
async function loadReviews() {
    try {
        const response = await fetch(`${API_BASE}/review/get`);
        const data = await response.json();
        const reviewsList = document.getElementById('reviewsList');
        reviewsList.innerHTML = data.reviews.map(review => `
            <div class="item">
                <p><strong>Company ID:</strong> ${review.company}</p>
                <p><strong>Email:</strong> ${review.email}</p>
                <p><strong>Review:</strong> ${review.reviews}</p>
                <p><strong>Likes:</strong> ${review.likes.length}</p>
            </div>
        `).join('');
    } catch (error) {
        alert('Error loading reviews');
    }
}

// Like Form Submission
document.getElementById('likeForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const reviews = document.getElementById('likeReview').value;
    const student = document.getElementById('likeStudent').value;

    try {
        const response = await fetch(`${API_BASE}/likes/like`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ reviews, student })
        });
        const data = await response.json();
        alert('Review liked successfully');
    } catch (error) {
        alert('Error liking review');
    }
});
