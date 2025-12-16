import { createIcons, icons } from 'lucide';
import { personalInfo, skills, projects } from './data.js';

// Initialize Lucide Icons
function initIcons() {
  createIcons({ icons });
}

// Populate Content
function loadContent() {
  // Personal Info
  document.getElementById('hero-name').textContent = personalInfo.name;
  document.getElementById('hero-role').textContent = personalInfo.role;
  document.getElementById('hero-bio').textContent = personalInfo.bio;
  document.getElementById('email-text').textContent = personalInfo.email;
  document.getElementById('contact-email').href = `mailto:${personalInfo.email}`;
  document.getElementById('year').textContent = new Date().getFullYear();

  // Skills
  const skillsContainer = document.getElementById('skills-container');
  skills.forEach(skill => {
    const span = document.createElement('span');
    span.className = 'skill-tag';
    span.textContent = skill;
    skillsContainer.appendChild(span);
  });

  // Projects
  const projectsContainer = document.getElementById('projects-container');
  projects.forEach(project => {
    const card = document.createElement('article');
    card.className = 'project-card';
    card.innerHTML = `
      <div class="project-image-container">
        <img src="${project.image}" alt="${project.title}" class="project-image" loading="lazy">
      </div>
      <div class="project-content">
        <h3 class="project-title">${project.title}</h3>
        <div class="project-tags">
          ${project.tags.map(tag => `<span class="project-tag">${tag}</span>`).join('')}
        </div>
        <p class="project-desc">${project.description}</p>
        <a href="${project.link}" class="project-link">
          View Project <i data-lucide="arrow-right" style="width: 16px; height: 16px;"></i>
        </a>
      </div>
    `;
    projectsContainer.appendChild(card);
  });

  // Socials
  const socialContainer = document.getElementById('social-links');
  const socialIconsMap = {
    github: 'github',
    linkedin: 'linkedin',
    twitter: 'twitter'
  };
  
  Object.entries(personalInfo.socials).forEach(([platform, url]) => {
    const a = document.createElement('a');
    a.href = url;
    a.className = 'social-icon';
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    a.ariaLabel = platform; // Accessibility improvement
    a.innerHTML = `<i data-lucide="${socialIconsMap[platform] || 'link'}" width="24" height="24"></i>`;
    socialContainer.appendChild(a);
  });

  // Re-init icons for dynamic content
  initIcons();
}

// Theme Toggle Logic
function initTheme() {
  const themeToggle = document.getElementById('theme-toggle');
  const html = document.documentElement;
  
  // Check system preference or saved theme
  const savedTheme = localStorage.getItem('theme');
  const systemDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  
  if (savedTheme) {
    html.setAttribute('data-theme', savedTheme);
  } else if (systemDark) {
    html.setAttribute('data-theme', 'dark');
  } else {
    html.setAttribute('data-theme', 'light');
  }

  themeToggle.addEventListener('click', () => {
    const currentTheme = html.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    html.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
  });
}

// Mobile Menu Logic
function initMobileMenu() {
  const btn = document.getElementById('mobile-menu-btn');
  const nav = document.getElementById('nav-links');
  
  btn.addEventListener('click', () => {
    nav.classList.toggle('active');
    const iconName = nav.classList.contains('active') ? 'x' : 'menu';
    
    // Update icon manually since Lucide doesn't auto-update on class change
    btn.innerHTML = `<i data-lucide="${iconName}"></i>`;
    initIcons();
  });

  // Close menu when clicking a link
  nav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      nav.classList.remove('active');
      btn.innerHTML = `<i data-lucide="menu"></i>`;
      initIcons();
    });
  });
}

// Initialize App
document.addEventListener('DOMContentLoaded', () => {
  loadContent();
  initTheme();
  initMobileMenu();
  initIcons();
});
