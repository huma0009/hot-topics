const container = document.getElementById('dynamicContent');
const links = document.querySelectorAll('.nav-link');
let currentActiveLink = null;
let url = 'partials/home.html';  

const loadContent = (urlFeed) => {
    container.innerHTML = '<div class="loading-spinner"><i class="fas fa-spinner fa-pulse"></i> Loading content...</div>';
    
    fetch(urlFeed)
        .then(response => {
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            return response.text();
        })
        .then(html => {
            container.innerHTML = html;
            history.pushState({page: urlFeed}, '', `#${urlFeed === 'partials/home.html' ? '' : 'portfolio'}`);
            
            updateActiveLink(urlFeed);
        })
        .catch(error => {
            console.error('Error loading partial:', error);
            container.innerHTML = `<div class="loading-spinner" style="color: #C17A3A;"><i class="fas fa-exclamation-triangle"></i> Failed to load content. Please try again.</div>`;
        });
};

function updateActiveLink(activeUrl) {
    links.forEach(link => {
        const hrefValue = link.getAttribute('href');
        if (hrefValue === activeUrl) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
}

const selectContent = (event) => {
    event.preventDefault();
    const targetLink = event.currentTarget;
    const hrefValue = targetLink.getAttribute('href');
    if (hrefValue) {
        loadContent(hrefValue);
    }
};

links.forEach(link => {
    link.addEventListener('click', selectContent);
});

loadContent(url);

window.addEventListener('popstate', (event) => {
    let currentPath = window.location.hash.substring(1) || 'partials/home.html';
    if (currentPath === 'portfolio') currentPath = 'partials/portfolio.html';
    else if (currentPath === '' || currentPath === 'home') currentPath = 'partials/home.html';
    if (currentPath.includes('partials/')) {
        loadContent(currentPath);
    } else {
        loadContent('partials/home.html');
    }
});

if (window.location.hash === '#portfolio') {
    loadContent('partials/portfolio.html');
}