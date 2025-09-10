// Carrega os dados do projeto do localStorage
document.addEventListener('DOMContentLoaded', () => {
    const projectData = JSON.parse(localStorage.getItem('currentProject'));
    
    if (projectData) {
        populateProjectDetails(projectData);
    } else {
        // Se não há dados, redireciona para a página principal
        window.location.href = '../index.html';
    }
});

// Função para popular os detalhes do projeto
function populateProjectDetails(data) {
    // Atualiza o título da página
    document.title = `${data.title} - Meu Portfólio`;
    
    // Atualiza os elementos da página
    document.getElementById('project-title').textContent = data.title;
    document.getElementById('tech-stack').textContent = data.techStack;
    document.getElementById('project-full-description').innerHTML = data.fullDescription;

    
    // Atualiza o vídeo (APENAS se o elemento existir)
    const videoElement = document.getElementById('project-video');
    if (videoElement) {
    videoElement.src = data.videoUrl;
    }
    
    // Atualiza os links
    document.getElementById('live-link').href = data.liveUrl || "#";
    document.getElementById('github-link').href = data.githubUrl || "#";

    
    // Atualiza a lista de tecnologias
    const techList = document.getElementById('tech-list');
    techList.innerHTML = '';
    data.technologies.forEach(tech => {
        const techItem = document.createElement('span');
        techItem.className = 'tech-item';
        techItem.textContent = tech;
        techList.appendChild(techItem);
    });
    
    // Atualiza a galeria de imagens
    updateGallery(data.images);
    
    // Adiciona animações de entrada
    animateElements();
}

// Função para atualizar a galeria
function updateGallery(images) {
    const galleryGrid = document.querySelector('.gallery-grid');
    galleryGrid.innerHTML = '';
    
    images.forEach((image, index) => {
        const galleryItem = document.createElement('div');
        galleryItem.className = 'gallery-item';
        galleryItem.innerHTML = `
            <img src="${image.src}" alt="${image.caption}" class="gallery-image" loading="lazy">
            <p class="gallery-caption">${image.caption}</p>
        `;
        
        // Adiciona evento de clique para abrir modal (opcional)
        galleryItem.addEventListener('click', () => {
            openImageModal(image.src, image.caption);
        });
        
        galleryGrid.appendChild(galleryItem);
    });
}

// Função para abrir modal de imagem (opcional)
function openImageModal(src, caption) {
    // Cria o modal
    const modal = document.createElement('div');
    modal.className = 'image-modal';
    modal.innerHTML = `
        <div class="modal-content">
            <span class="close-modal">&times;</span>
            <img src="${src}" alt="${caption}" class="modal-image">
            <p class="modal-caption">${caption}</p>
        </div>
    `;
    
    // Adiciona estilos do modal
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0,0,0,0.9);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 1000;
        opacity: 0;
        transition: opacity 0.3s ease;
    `;
    
    const modalContent = modal.querySelector('.modal-content');
    modalContent.style.cssText = `
        position: relative;
        max-width: 90%;
        max-height: 90%;
        text-align: center;
    `;
    
    const modalImage = modal.querySelector('.modal-image');
    modalImage.style.cssText = `
        max-width: 100%;
        max-height: 80vh;
        object-fit: contain;
        border-radius: 10px;
    `;
    
    const closeBtn = modal.querySelector('.close-modal');
    closeBtn.style.cssText = `
        position: absolute;
        top: -40px;
        right: 0;
        color: white;
        font-size: 2rem;
        cursor: pointer;
        background: none;
        border: none;
    `;
    
    const modalCaption = modal.querySelector('.modal-caption');
    modalCaption.style.cssText = `
        color: white;
        margin-top: 1rem;
        font-size: 1.1rem;
    `;
    
    // Adiciona o modal ao body
    document.body.appendChild(modal);
    
    // Anima a entrada
    setTimeout(() => {
        modal.style.opacity = '1';
    }, 10);
    
    // Event listeners para fechar o modal
    closeBtn.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });
    
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeModal();
        }
    });
    
    function closeModal() {
        modal.style.opacity = '0';
        setTimeout(() => {
            document.body.removeChild(modal);
        }, 300);
    }
}

// Função para animar elementos na entrada
function animateElements() {
    const elements = document.querySelectorAll('section');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, {
        threshold: 0.1
    });
    
    elements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(element);
    });
}

// Função para copiar link do projeto
function copyProjectLink() {
    const currentUrl = window.location.href;
    navigator.clipboard.writeText(currentUrl).then(() => {
        showNotification('Link copiado para a área de transferência!');
    });
}

// Função para mostrar notificações
function showNotification(message) {
    const notification = document.createElement('div');
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #4CAF50;
        color: white;
        padding: 1rem 2rem;
        border-radius: 5px;
        z-index: 1000;
        opacity: 0;
        transition: opacity 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.opacity = '1';
    }, 10);
    
    setTimeout(() => {
        notification.style.opacity = '0';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Adiciona funcionalidade de scroll suave para links internos
document.querySelectorAll('a[href^="#"]:not([href="#"])').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Adiciona efeito parallax sutil no header (opcional)
/*window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const header = document.querySelector('.project-header');
    if (header) {
        header.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
});*/

// Lazy loading para imagens
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src || img.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    });
    
    document.querySelectorAll('img[loading="lazy"]').forEach(img => {
        imageObserver.observe(img);
    });
}

