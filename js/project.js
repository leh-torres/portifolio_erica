let currentProject = null;
let currentImageIndex = 0;

document.addEventListener('DOMContentLoaded', function() {
    const urlParams = new URLSearchParams(window.location.search);
    const projectId = parseInt(urlParams.get('id'), 10);
    
    if (projectId) {
        loadProject(projectId);
    } else {
        window.location.href = 'index.html#projetos';
    }
});

function loadProject(projectId) {
    currentProject = projectsData.find(p => p.id === projectId);
    
    if (!currentProject) {
        window.location.href = 'index.html#projetos';
        return;
    }
    
    document.getElementById('projectTitle').textContent = currentProject.name;
    document.getElementById('projectCategory').textContent = currentProject.category;
    document.getElementById('projectYear').textContent = currentProject.year;
    const description = document.getElementById('projectDescription');
    description.replaceChildren();
    currentProject.description.split(/\n\s*\n/).forEach((paragraph) => {
        const element = document.createElement('p');
        element.textContent = paragraph.trim();
        description.appendChild(element);
    });
    
    const projectImages = document.getElementById('projectImages');
    currentProject.images.forEach((imageSrc, index) => {
        const imageItem = createImageItem(imageSrc, index);
        projectImages.appendChild(imageItem);
    });
    
    setupNavigation(projectId);
    initLightbox();
}

function createImageItem(imageSrc, index) {
    const imageItem = document.createElement('div');
    imageItem.className = 'project-gallery__item loading';
    imageItem.dataset.index = index;
    
    const image = document.createElement('img');
    image.src = imageSrc;
    image.alt = `${currentProject.name} - Imagem ${index + 1}`;
    image.className = 'project-gallery__img';
    image.loading = 'lazy';
    image.decoding = 'async';
    
    // Remover classe loading quando a imagem carregar
    image.onload = function() {
        imageItem.classList.remove('loading');
    };
    
    imageItem.appendChild(image);
    
    imageItem.addEventListener('click', function() {
        openLightbox(index);
    });
    
    return imageItem;
}

function setupNavigation(currentId) {
    const currentIndex = projectsData.findIndex(p => p.id === currentId);
    const prevIndex = currentIndex > 0 ? currentIndex - 1 : projectsData.length - 1;
    const nextIndex = currentIndex < projectsData.length - 1 ? currentIndex + 1 : 0;
    
    const prevProject = projectsData[prevIndex];
    const nextProject = projectsData[nextIndex];
    
    const prevLink = document.getElementById('prevProject');
    const nextLink = document.getElementById('nextProject');
    
    prevLink.href = `project.html?id=${prevProject.id}`;
    document.getElementById('prevTitle').textContent = prevProject.name;
    
    nextLink.href = `project.html?id=${nextProject.id}`;
    document.getElementById('nextTitle').textContent = nextProject.name;
}

function initLightbox() {
    const lightbox = document.getElementById('lightbox');
    const lightboxClose = document.getElementById('lightboxClose');
    const lightboxPrev = document.getElementById('lightboxPrev');
    const lightboxNext = document.getElementById('lightboxNext');
    
    lightboxClose.addEventListener('click', closeLightbox);
    lightboxPrev.addEventListener('click', showPrevImage);
    lightboxNext.addEventListener('click', showNextImage);
    
    lightbox.addEventListener('click', function(e) {
        if (e.target === lightbox) {
            closeLightbox();
        }
    });
    
    document.addEventListener('keydown', function(e) {
        if (!lightbox.classList.contains('active')) return;
        
        switch(e.key) {
            case 'Escape':
                closeLightbox();
                break;
            case 'ArrowLeft':
                showPrevImage();
                break;
            case 'ArrowRight':
                showNextImage();
                break;
        }
    });
}

function openLightbox(index) {
    currentImageIndex = index;
    const lightbox = document.getElementById('lightbox');
    const lightboxImage = document.getElementById('lightboxImage');
    
    lightboxImage.src = currentProject.images[currentImageIndex];
    lightboxImage.alt = `${currentProject.name} - Imagem ${currentImageIndex + 1}`;
    
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeLightbox() {
    const lightbox = document.getElementById('lightbox');
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
}

function showPrevImage() {
    currentImageIndex = currentImageIndex > 0 
        ? currentImageIndex - 1 
        : currentProject.images.length - 1;
    updateLightboxImage();
}

function showNextImage() {
    currentImageIndex = currentImageIndex < currentProject.images.length - 1 
        ? currentImageIndex + 1 
        : 0;
    updateLightboxImage();
}

function updateLightboxImage() {
    const lightboxImage = document.getElementById('lightboxImage');
    lightboxImage.style.opacity = '0';
    
    setTimeout(() => {
        lightboxImage.src = currentProject.images[currentImageIndex];
        lightboxImage.alt = `${currentProject.name} - Imagem ${currentImageIndex + 1}`;
        lightboxImage.style.opacity = '1';
    }, 150);
}
