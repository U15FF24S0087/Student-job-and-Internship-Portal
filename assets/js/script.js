const jobs = [
  {
    id: 1,
    company: 'BrightLabs',
    role: 'Frontend Developer Intern',
    location: 'Remote',
    salary: '$800/mo',
    type: 'Internship',
    tags: ['HTML', 'CSS', 'JavaScript'],
    description:
      'Join our product team to build modern, accessible web experiences for educational products.',
    requirements: 'Basic knowledge of HTML, CSS, and JavaScript. Portfolio or coursework preferred.'
  },
  {
    id: 2,
    company: 'Nexa Solutions',
    role: 'Data Analyst',
    location: 'New York',
    salary: '$72k/yr',
    type: 'Job',
    tags: ['SQL', 'Python', 'Analytics'],
    description:
      'Help translate business goals into measurable insights using dashboards and analytics tools.',
    requirements: 'Experience with SQL and Excel or Python. Strong communication skills.'
  },
  {
    id: 3,
    company: 'Spark Studio',
    role: 'UI/UX Design Intern',
    location: 'Chicago',
    salary: '$700/mo',
    type: 'Internship',
    tags: ['Figma', 'Design Systems', 'Research'],
    description:
      'Create polished interfaces and collaborate with product designers on real client projects.',
    requirements: 'Figma experience and interest in user-centered design.'
  },
  {
    id: 4,
    company: 'Orbit Tech',
    role: 'Software Engineer',
    location: 'Remote',
    salary: '$90k/yr',
    type: 'Job',
    tags: ['React', 'Node.js', 'MongoDB'],
    description:
      'Build scalable web applications for modern SaaS products with a collaborative team.',
    requirements: 'Experience with React and Node.js. Strong debugging and team collaboration.'
  }
];

let applications = [];
let currentTheme = localStorage.getItem('portal-theme') || 'light';

function initTheme() {
  document.body.classList.toggle('dark', currentTheme === 'dark');
  document.querySelectorAll('[data-theme-toggle]').forEach((btn) => {
    btn.textContent = currentTheme === 'dark' ? '🌙' : '☀️';
  });
}

function renderFeaturedJobs() {
  const host = document.getElementById('featuredJobs');
  if (!host) return;

  host.innerHTML = jobs.slice(0, 3).map((job) => `
    <article class="job-card">
      <h3>${job.role}</h3>
      <p><strong>${job.company}</strong></p>
      <div class="job-badges">
        <span class="tag">${job.type}</span>
        ${job.tags.slice(0, 2).map((tag) => `<span class="tag">${tag}</span>`).join('')}
      </div>
      <div class="job-meta">
        <span>${job.location}</span>
        <span>${job.salary}</span>
      </div>
      <div class="job-actions">
        <a class="btn btn-primary" href="details.html?id=${job.id}">View Details</a>
        <button class="btn btn-secondary" data-save-job="${job.id}">Save</button>
      </div>
    </article>
  `).join('');
}

function renderJobList() {
  const host = document.getElementById('jobList');
  if (!host) return;

  const search = document.getElementById('jobSearch')?.value.toLowerCase() || '';
  const type = document.getElementById('jobFilterType')?.value || 'all';
  const location = document.getElementById('jobFilterLocation')?.value || 'all';

  const filtered = jobs.filter((job) => {
    const matchesSearch = `${job.role} ${job.tags.join(' ')}`.toLowerCase().includes(search);
    const matchesType = type === 'all' || job.type === type;
    const matchesLocation = location === 'all' || job.location === location;
    return matchesSearch && matchesType && matchesLocation;
  });

  host.innerHTML = filtered.length
    ? filtered.map((job) => `
        <article class="job-card">
          <h3>${job.role}</h3>
          <p><strong>${job.company}</strong></p>
          <div class="job-badges">
            <span class="tag">${job.type}</span>
            ${job.tags.map((tag) => `<span class="tag">${tag}</span>`).join('')}
          </div>
          <p>${job.description}</p>
          <div class="job-meta">
            <span>${job.location}</span>
            <span>${job.salary}</span>
          </div>
          <div class="job-actions">
            <a class="btn btn-primary" href="details.html?id=${job.id}">Apply</a>
            <button class="btn btn-secondary" data-save-job="${job.id}">Save</button>
          </div>
        </article>
      `).join('')
    : '<p>No jobs match the selected filters.</p>';

  populateLocationFilter();
}

function populateLocationFilter() {
  const select = document.getElementById('jobFilterLocation');
  if (!select) return;
  const existing = new Set(jobs.map((job) => job.location));
  select.innerHTML = '<option value="all">All locations</option>' + [...existing].map((loc) => `<option value="${loc}">${loc}</option>`).join('');
}

function renderDetails() {
  const host = document.getElementById('jobDetails');
  if (!host) return;

  const params = new URLSearchParams(window.location.search);
  const jobId = Number(params.get('id'));
  const job = jobs.find((item) => item.id === jobId) || jobs[0];

  host.innerHTML = `
    <h2>${job.role}</h2>
    <p><strong>${job.company}</strong> • ${job.location} • ${job.salary}</p>
    <div class="job-badges">
      <span class="tag">${job.type}</span>
      ${job.tags.map((tag) => `<span class="tag">${tag}</span>`).join('')}
    </div>
    <p>${job.description}</p>
    <h3>Requirements</h3>
    <p>${job.requirements}</p>
    <h3>About this role</h3>
    <p>Great for students seeking practical experience with meaningful mentorship and growth opportunities.</p>
  `;
}

function setupAuthModal() {
  const modal = document.getElementById('authModal');
  const openButtons = document.querySelectorAll('[data-open-auth]');
  const closeButton = document.querySelector('[data-close-auth]');
  const tabs = document.querySelectorAll('.tab');
  const forms = document.querySelectorAll('.auth-form');

  openButtons.forEach((btn) => btn.addEventListener('click', () => modal.classList.add('open')));
  closeButton?.addEventListener('click', () => modal.classList.remove('open'));
  modal?.addEventListener('click', (event) => {
    if (event.target === modal) modal.classList.remove('open');
  });

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      tabs.forEach((item) => item.classList.remove('active'));
      tab.classList.add('active');
      const target = tab.dataset.tab;
      forms.forEach((form) => form.classList.toggle('active-form', form.id === `${target}Form`));
    });
  });

  document.getElementById('registerForm')?.addEventListener('submit', (event) => {
    event.preventDefault();
    const formData = new FormData(event.target);
    const name = formData.get('name');
    const email = formData.get('email');
    const password = formData.get('password');
    if (!name || !email || !password) {
      showAuthMessage('Please fill all fields.');
      return;
    }
    localStorage.setItem('portal-user', JSON.stringify({ name, email }));
    showAuthMessage('Registration successful. You can now log in.');
    event.target.reset();
  });

  document.getElementById('loginForm')?.addEventListener('submit', (event) => {
    event.preventDefault();
    const formData = new FormData(event.target);
    const email = formData.get('email');
    const password = formData.get('password');
    const user = JSON.parse(localStorage.getItem('portal-user') || 'null');
    if (user && user.email === email && password) {
      showAuthMessage('Login successful.');
      document.getElementById('authButton').textContent = user.name;
      modal.classList.remove('open');
    } else {
      showAuthMessage('Invalid credentials. Please register first.');
    }
  });
}

function showAuthMessage(message) {
  document.getElementById('authMessage').textContent = message;
}

function setupThemeToggle() {
  document.querySelectorAll('[data-theme-toggle]').forEach((btn) => {
    btn.addEventListener('click', () => {
      currentTheme = currentTheme === 'dark' ? 'light' : 'dark';
      localStorage.setItem('portal-theme', currentTheme);
      initTheme();
    });
  });
}

function setupHomeSearch() {
  document.getElementById('homeSearchForm')?.addEventListener('submit', (event) => {
    event.preventDefault();
    const formData = new FormData(event.target);
    const role = formData.get('role')?.toString().trim() || '';
    const location = formData.get('location')?.toString().trim() || '';
    const skills = formData.get('skills')?.toString().trim() || '';
    const query = new URLSearchParams({ role, location, skills });
    window.location.href = `jobs.html?${query.toString()}`;
  });
}

function applyHomeSearchParams() {
  const params = new URLSearchParams(window.location.search);
  const role = params.get('role') || '';
  const location = params.get('location') || '';
  const skills = params.get('skills') || '';

  const searchInput = document.getElementById('jobSearch');
  if (searchInput && (role || location || skills)) {
    searchInput.value = `${role} ${skills}`.trim();
  }
}

function setupApplyForm() {
  document.getElementById('applyForm')?.addEventListener('submit', (event) => {
    event.preventDefault();
    const formData = new FormData(event.target);
    applications.push({
      name: formData.get('name'),
      email: formData.get('email'),
      phone: formData.get('phone'),
      message: formData.get('message')
    });
    alert('Application submitted successfully!');
    event.target.reset();
    renderApplications();
  });
}

function setupAdmin() {
  const form = document.getElementById('jobForm');
  const adminLoginForm = document.getElementById('adminLoginForm');
  const adminDashboard = document.getElementById('adminDashboard');
  const adminLoginSection = document.getElementById('adminLoginSection');
  const logoutAdmin = document.getElementById('logoutAdmin');

  const isAdminLoggedIn = sessionStorage.getItem('admin-auth') === 'true';
  if (isAdminLoggedIn) {
    adminLoginSection.classList.add('hidden');
    adminDashboard.classList.remove('hidden');
  }

  adminLoginForm?.addEventListener('submit', (event) => {
    event.preventDefault();
    const formData = new FormData(event.target);
    const email = formData.get('email');
    const password = formData.get('password');
    if (email === 'admin@portal.com' && password === 'admin123') {
      sessionStorage.setItem('admin-auth', 'true');
      adminLoginSection.classList.add('hidden');
      adminDashboard.classList.remove('hidden');
    } else {
      alert('Invalid admin credentials');
    }
  });

  logoutAdmin?.addEventListener('click', () => {
    sessionStorage.removeItem('admin-auth');
    adminDashboard.classList.add('hidden');
    adminLoginSection.classList.remove('hidden');
  });

  form?.addEventListener('submit', (event) => {
    event.preventDefault();
    const formData = new FormData(event.target);
    const jobId = Number(formData.get('jobId')) || jobs.length + 1;
    const newJob = {
      id: jobId,
      company: formData.get('company'),
      role: formData.get('role'),
      location: formData.get('location'),
      salary: formData.get('salary'),
      type: formData.get('type'),
      tags: formData.get('tags').split(','),
      description: formData.get('description'),
      requirements: formData.get('requirements')
    };
    const existingIndex = jobs.findIndex((job) => job.id === jobId);
    if (existingIndex >= 0) {
      jobs[existingIndex] = newJob;
    } else {
      jobs.push(newJob);
    }
    event.target.reset();
    renderAdminJobs();
    alert('Posting saved successfully');
  });

  renderAdminJobs();
  renderApplications();
}

function renderAdminJobs() {
  const host = document.getElementById('adminJobList');
  if (!host) return;
  host.innerHTML = jobs.map((job) => `
    <div class="list-item">
      <strong>${job.role}</strong> at ${job.company}
      <div class="job-actions">
        <button class="btn btn-secondary" onclick="editJob(${job.id})">Edit</button>
        <button class="btn btn-secondary" onclick="deleteJob(${job.id})">Delete</button>
      </div>
    </div>
  `).join('');
}

function renderApplications() {
  const host = document.getElementById('adminApplications');
  if (!host) return;
  host.innerHTML = applications.length
    ? applications.map((application) => `
        <div class="list-item">
          <strong>${application.name}</strong>
          <div>${application.email} • ${application.phone}</div>
          <div>${application.message || 'No message provided.'}</div>
        </div>
      `).join('')
    : '<p>No applications were submitted yet.</p>';
}

function editJob(jobId) {
  const job = jobs.find((item) => item.id === jobId);
  if (!job) return;
  const form = document.getElementById('jobForm');
  form.jobId.value = job.id;
  form.company.value = job.company;
  form.role.value = job.role;
  form.location.value = job.location;
  form.salary.value = job.salary;
  form.type.value = job.type;
  form.tags.value = job.tags.join(', ');
  form.description.value = job.description;
  form.requirements.value = job.requirements;
}

function deleteJob(jobId) {
  const index = jobs.findIndex((job) => job.id === jobId);
  if (index >= 0) {
    jobs.splice(index, 1);
    renderAdminJobs();
  }
}

function setupSaveButtons() {
  document.addEventListener('click', (event) => {
    const button = event.target.closest('[data-save-job]');
    if (button) {
      const jobId = Number(button.getAttribute('data-save-job'));
      const saved = JSON.parse(localStorage.getItem('saved-jobs') || '[]');
      if (!saved.includes(jobId)) {
        saved.push(jobId);
        localStorage.setItem('saved-jobs', JSON.stringify(saved));
        alert('Job saved successfully');
      } else {
        alert('This job is already saved');
      }
    }
  });
}

function initializePage() {
  initTheme();
  setupThemeToggle();
  setupAuthModal();
  setupHomeSearch();
  applyHomeSearchParams();
  setupApplyForm();
  setupAdmin();
  setupSaveButtons();
  renderFeaturedJobs();
  renderJobList();
  renderDetails();
  const user = JSON.parse(localStorage.getItem('portal-user') || 'null');
  const authButton = document.getElementById('authButton');
  if (user && authButton) {
    authButton.textContent = user.name;
  }
}

document.addEventListener('DOMContentLoaded', initializePage);
