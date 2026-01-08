document.addEventListener('DOMContentLoaded', () => {
    fetch('data.json')
        .then(response => response.json())
        .then(data => {
            loadProfile(data.profile);
            renderLinks(data.links);
            renderFooter(data.footer);
        })
        .catch(error => console.error('Error loading data:', error));
});

function loadProfile(profile) {
    document.getElementById('profile-name').textContent = profile.name;
    document.getElementById('profile-handle').textContent = profile.handle;
    document.getElementById('profile-bio').textContent = profile.bio;
    document.getElementById('profile-img').src = profile.avatar;
}

function renderLinks(links) {
    const container = document.getElementById('links-container');

    links.forEach((link, index) => {
        const a = document.createElement('a');
        a.href = link.url;
        a.className = 'link-card fade-in-up';
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
        a.style.animationDelay = `${index * 0.15}s`;

        a.innerHTML = `
            <i class="${link.icon} link-icon" style="color: ${link.color}"></i>
            <span class="link-text">${link.platform}</span>
            <i class="fa-solid fa-chevron-right link-arrow"></i>
        `;

        container.appendChild(a);
    });
}

function renderFooter(footer) {
    const footerText = document.getElementById('footer-text');

    footerText.innerHTML = `
        ${footer.text} 
        <a href="${footer.website}" target="_blank" rel="noopener noreferrer" class="redix-link">
            ${footer.company}
        </a>
    `;
}