// Dados dos projetos
const projectsData = {
    1: {
        title: "Landing Page / E-Commerce",
        description: "Um projeto de e-commerce front-end que simula uma jornada de compra completa, desde a seleção de produtos até a finalização do pagamento. Desenvolvido com HTML5, CSS3 e JavaScript puro (Vanilla JS), com foco em design responsivo, usabilidade e interatividade.",
        fullDescription: `
        <p>O FOX U.S. Store é um projeto de e-commerce front-end que simula uma jornada de compra completa, desde a seleção de produtos até a finalização do pagamento. Desenvolvido com HTML5, CSS3 e JavaScript puro (Vanilla JS), o projeto demonstra a aplicação de conceitos fundamentais do desenvolvimento web moderno, com foco em design responsivo, usabilidade e interatividade.</p>
        <br>
        <p><strong>Funcionalidades em Destaque</strong></p>
        <br>
        <p><strong>Carrinho de Compras Dinâmico:</strong> Implementação de controle de quantidade de itens, com cálculo de subtotal e frete (simulado) atualizados em tempo real.</p>
        <p><strong>Checkout Inteligente e Validado:</strong> Formulário multi-etapas com máscaras de input para CPF, CEP e telefone, e integração com a API ViaCEP para preenchimento automático de endereço, otimizando a experiência do usuário.</p>
        <p><strong>Fluxo de Pagamento Simulado via PIX:</strong> Geração de QR Code e código de pagamento, com funcionalidade de "copiar e colar" e um modal de confirmação, replicando um fluxo de transação real.</p>
        <p><strong>Interface de Produto Interativa:</strong> Página de produto com carrossel de imagens, miniaturas navegáveis e abas para descrição detalhada e avaliações.</p>
        <p><strong>Design Totalmente Responsivo:</strong> A aplicação foi construída com as abordagens Flexbox e Grid Layout, garantindo uma experiência de usuário consistente e adaptável para desktops, tablets e dispositivos móveis.</p>
        <br>
        <p><strong>Tecnologias e Conceitos Aplicados</strong></p>
        <br>
        <p><strong>HTML5 Semântico:</strong> Estruturação de conteúdo otimizada para acessibilidade e SEO.</p>
        <p><strong>CSS3 Avançado:</strong> Utilização de Flexbox, Grid, Media Queries, além de microinterações e transições para uma interface fluida e moderna.</p>
        <p><strong>JavaScript (ES6+):</strong>
        <br>
        <i>Manipulação avançada do DOM para interatividade.
        <br>
        Validação de formulários e aplicação de máscaras de input.
        <br>
        Gerenciamento de estado do carrinho através do localStorage.
        <br>
        Consumo de APIs de terceiros utilizando fetch.</i>
        <br></p>

        <p><strong>Foco em UX/UI:</strong> O projeto equilibra código limpo e boas práticas com uma interface intuitiva, feedback visual claro e um layout esteticamente agradável, demonstrando uma preocupação tanto com a engenharia quanto com o usuário final.
        Este projeto se destaca pela sua abordagem realista, estrutura de código modular e escalável, e pela combinação eficaz de habilidades técnicas com um design centrado no usuário, tornando-o um case completo e relevante para o mercado.</p>
        `,
        techStack: "HTML5 • CSS3 • JavaScript puro (Vanilla JS)",
        technologies: ["HTML5", "CSS3", "JavaScript"],
        videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
        liveUrl: "https://fox-projectpage.vercel.app/",
        githubUrl: "https://github.com/DoctorS-2015/Fox-Project-E_commerce-Landing_Page.git",
        images: [
            { src: "../images/flow-1.png", caption: "Página inicial do e-commerce (Mobile)" },
            { src: "../images/flow-2.png", caption: "Carrinho" },
            { src: "../images/endereco.png", caption: "Páginas Complementares 1" },
            { src: "../images/contato.png", caption: "Páginas Complementares 2" },
            { src: "../images/flow-3.png", caption: "Formulário De Compras" },
            { src: "../images/flow-4.png", caption: "Checkout De Pagamento" }
        ]
    },
    2: {
        title: "Helping – Plataforma de Financiamento Coletivo Segura",
        description: "Uma plataforma de financiamento coletivo inspirada em soluções reais de doação e crowdfunding. Seu objetivo é aliar tecnologia, usabilidade e segurança, oferecendo um ambiente confiável para campanhas de arrecadação.",
        fullDescription: `
        <p>Este projeto é uma plataforma de financiamento coletivo inspirada em soluções reais de doação e crowdfunding. Seu objetivo é aliar tecnologia, usabilidade e segurança, oferecendo um ambiente confiável para campanhas de arrecadação.</p>
        <br>
        <p><strong>🔑 Principais recursos implementados</strong></p>
        
        <p>Frontend responsivo com HTML5 e CSS3, projetado para desktop e mobile-first.</p>
        <p>Estrutura modular de templates no Flask, separando páginas como Quem Somos, Como Ajudar, Login, Política de Privacidade etc.</p>
        <p>Formulários dinâmicos com validação em JavaScript (e-mail, CPF, telefone e valores monetários).</p>
        <p>Interações UX como modal de segurança, acordeão de FAQs, abas dinâmicas e botões de compartilhamento com cópia automática de links e chaves Pix.</p>
        <p>LocalStorage para manter dados temporários entre páginas (fluxo de contribuição → pagamento Pix).</p>
        <br>
        <p><strong>🔒Camada de segurança no backend Flask, incluindo:</strong></p>
        
        <p>CSRF Protection com Flask-WTF;</p>
        <p>Rate limiting com Flask-Limiter;</p>
        <p>CSP Nonces para proteger scripts inline;</p>
        <p>Middlewares customizados para logging seguro, aplicação de headers de segurança e filtragem de bots.</p>
        <p>Boas práticas de código: organização por módulos, limpeza de redundâncias, padronização de estilos e indentação.</p>
        <br>
        <p><strong>⚙️ Tecnologias utilizadas</strong></p>
        
        <p>Backend: Flask (Python)
        <br>
        Segurança: Flask-WTF, Flask-Limiter, headers HTTP customizados
        <br>
        Frontend: HTML5, CSS3 (páginas responsivas), JavaScript ES6
        <br>
        Infra: Dotenv para variáveis de ambiente</p>
        <br>
        <p><strong>💡 Aplicabilidade prática</strong></p>
        <i>ONGs, abrigos e instituições sociais que necessitam arrecadar fundos.</i>
        <br>
        <i>Empresas que buscam crowdfunding como modelo de negócio.</i>
        <br>
        <i>Ambientes educacionais para ensino de boas práticas em Flask e segurança web.</i>`,
        techStack: "Python(Flask) • JavaScript(ES6) • HTML5 • CSS3",
        technologies: ["Python(Flask)", "JavaScript(ES6)", "HTML5", "CSS3"],
        videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
        liveUrl: "https://helping-project.onrender.com/",
        githubUrl: "https://github.com/DoctorS-2015/Helping-Project.git",
        images: [
            { src: "../images/flow-10.png", caption: "Página Inicial (Mobile)" },
            { src: "../images/flow-20.png", caption: "Detalhes Da Campanha" },
            { src: "../images/flow-30.png", caption: "Formulário De Doação" },
            { src: "../images/flow-40.png", caption: "Pagamento" },
            { src: "../images/finan.png", caption: "Páginas Complementares 1" },
            { src: "../images/transp.png", caption: "Páginas Complementares 2" },
            { src: "../images/flow-50.png", caption: "Login" }
        ]
    },
    3: {
        title: "Sistema de Gestão de Acesso a Eventos",
        description: "Este projeto demonstra a construção de um sistema web completo para controle de acesso e gestão de eventos, nele o gestor poderá administrar quantos e quaisquer eventos previamente cadastrados",
        fullDescription: `
        <p>Utilizando Python com Flask no backend e uma interface moderna desenvolvida com <strong>HTML, Tailwind CSS e JavaScript</strong>, a solução abrange desde a validação de acesso para participantes até um painel administrativo robusto para gerenciamento de eventos e relatórios.</p>
        <br>
        <p><strong>Destaques Técnicos:</strong></p>
        <br>
        <p><strong>Backend Robusto com Flask:</strong> Desenvolvimento de APIs e lógica de negócio utilizando o micro-framework Flask, garantindo escalabilidade e manutenibilidade.</p>
        <p><strong>Autenticação Segura com JWT:</strong> Implementação de um sistema de autenticação para administradores baseado em JSON Web Tokens (JWT), com armazenamento seguro em cookies HTTPOnly e hashing de senhas via Werkzeug.security, seguindo as melhores práticas de segurança.</p>
        <p><strong>Banco de Dados Relacional (MariaDB/MySQL):</strong> Modelagem e interação com um banco de dados relacional (acessos, eventos, users, ingressos, vips) utilizando SQLAlchemy ORM, com destaque para a flexibilidade de esquema que permite adaptação a diferentes convenções de nomenclatura de colunas.</p>
        <p><strong>Frontend Moderno e Interativo:</strong> Criação de uma experiência de usuário intuitiva e responsiva com HTML5, estilização profissional via Tailwind CSS e interatividade dinâmica com JavaScript puro, incluindo validação de CPF e formulários multi-etapas.</p>
        <p><strong>Funcionalidades Abrangentes:</strong> Desenvolvimento de módulos para validação de acesso (com lógica para VIPs e ingressos), gestão completa de eventos (CRUD), e geração de relatórios detalhados com exportação para CSV.</p>
        <br>
        <p><i>Este projeto reflete minha proficiência em desenvolvimento full-stack, segurança de aplicações web, design de banco de dados e criação de interfaces de usuário modernas, oferecendo uma visão clara da minha capacidade de entregar soluções completas e de alta qualidade.</i></p>
        <br>
        <p><strong>Para os testes de fluxo do projeto, utilize as credenciais abaixo:</strong></p>
        <p>LULA E BOLSONARO são nomes na lista VIP.</p>
        <p>ING123, ING456, ING789 são ingressos válidos</p>
        <p>Username: admin / Pass: Senha123 são os acessos administrativos.</p>
        <p><i>Para ter o acesso liberado, em todos os casos é preciso informar CPF válido.</i></p>`,
        techStack: "Python(Flask) • Tailwind CSS • JavaScript puro (Vanilla JS) • MySQL/MariaDB • JWT (JSON Web Tokens) • HTML5",
        technologies: ["HTML5", "CSS3", "JavaScript", "Tailwind CSS", "Python", "MySQL", "JWT"],
        videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
        liveUrl: "https://acesso-vip-ok.onrender.com/",
        githubUrl: "https://github.com/DoctorS-2015/Acesso_VIP_Ok",
        images: [
            { src: "../images/tela1.png", caption: "Acesso Participante" },
            { src: "../images/tela2.png", caption: "Acesso Participante (Mobile)" },
            { src: "../images/tela3.png", caption: "Admin" },
            { src: "../images/tela4.png", caption: "Relatorio De Acessos" },
            { src: "../images/tela5.png", caption: "Criação de Eventos" },
            { src: "../images/tela6.png", caption: "Painel De Controle" },
            { src: "../images/tela7.png", caption: "Visão Mobile 1" },
            { src: "../images/tela8.png", caption: "Visão Mobile 2" }
        ]
    },
    4: {
        title: "Portfólio Interativo – Apresentação de Projetos",
        description: "Portfólio pessoal desenvolvido do zero, com design moderno, animações fluidas e estrutura totalmente responsiva, pensado para destacar projetos de forma clara e interativa.",
        fullDescription: `
        <p><strong>O Portfólio Interativo</strong> foi desenvolvido com HTML5, CSS3 e JavaScript Vanilla, estruturado para oferecer uma experiência visual envolvente e dinâmica.
        O projeto conta com uma navegação fluida entre os projetos, efeitos de transição animados e responsividade completa, garantindo boa usabilidade em diferentes dispositivos.</p>
        <br>
        <p>O diferencial está no cuidado com a apresentação visual e na implementação de animações customizadas (entrada de textos, transições de imagens e efeitos de sobreposição). Além disso, cada projeto possui uma página dedicada com galeria de imagens, descrições detalhadas, links diretos e tecnologias utilizadas.</p>
        <br>
        <p>Esse projeto não é apenas uma vitrine, mas também um exemplo prático da minha capacidade de criar interfaces profissionais, organizar fluxos de conteúdo e integrar interatividade usando apenas tecnologias web fundamentais.</p>
        <br>
        <p>🔮 <strong>Possíveis evoluções futuras incluem:</strong></p>
        <p><i>Conversão para SPA (Single Page Application) com React ou Next.js;</i></p>
        <p><i>Integração com CMS Headless (Strapi/Contentful) para facilitar atualização de conteúdo;</i></p>
        <p><i>Uso de TypeScript e testes automatizados para aumentar a robustez;</i></p>
        <p><i>Otimização de SEO e acessibilidade para maior alcance e usabilidade."</i></p>`,
        techStack: "HTML5 • CSS3 • JavaScript puro (Vanilla JS)",
        technologies: ["HTML5", "CSS3", "JavaScript"],
        videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
        liveUrl: "https://portfolio-ramiriz.vercel.app/",
        githubUrl: "https://github.com/DoctorS-2015/Portfolio_Interativo",
        images: [
            { src: "../images/port1.png", caption: "Visão geral do dashboard" },
            { src: "../images/portmob1.png", caption: "Mobile" },
            { src: "../images/portmob2.png", caption: "Detalhes" },
            { src: "../images/portmob3.png", caption: "Design" }
        ]
    }
};

// Elementos DOM
let items = document.querySelectorAll('.item');
let nextBtn = document.getElementById('next');
let prevBtn = document.getElementById('prev');
let indicators = document.querySelectorAll('.indicator');

let currentIndex = 0;
const totalItems = items.length;

// Função para atualizar o projeto ativo
function updateActiveProject(index) {
    // Remove classe active de todos os itens
    items.forEach(item => item.classList.remove('active'));
    indicators.forEach(indicator => indicator.classList.remove('active'));
    
    // Adiciona classe active ao item atual
    items[index].classList.add('active');
    indicators[index].classList.add('active');
    
    currentIndex = index;
}

// Função para ir para o próximo projeto
function nextProject() {
    const nextIndex = (currentIndex + 1) % totalItems;
    updateActiveProject(nextIndex);
}

// Função para ir para o projeto anterior
function prevProject() {
    const nextIndex = currentIndex === 0 ? totalItems - 1 : currentIndex - 1;
    updateActiveProject(nextIndex);
}

// Event listeners para os botões de navegação
nextBtn.addEventListener('click', nextProject);
prevBtn.addEventListener('click', prevProject);

// Event listeners para os indicadores
indicators.forEach((indicator, index) => {
    indicator.addEventListener('click', () => {
        updateActiveProject(index);
    });
});

// Event listeners para as imagens dos projetos (redirecionamento)
items.forEach((item, index) => {
    const projectImage = item.querySelector('.project-image');
    if (projectImage) {
        projectImage.addEventListener('click', () => {
            const projectId = index + 1;
            // Salva os dados do projeto no localStorage
            localStorage.setItem('currentProject', JSON.stringify(projectsData[projectId]));
            // Redireciona para a página de detalhes
            window.location.href = 'projects/project-details.html';
        });
    }
});

// Navegação por teclado
document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') {
        nextProject();
    } else if (e.key === 'ArrowLeft') {
        prevProject();
    }
});

let autoPlayInterval;

function startAutoPlay() {
    autoPlayInterval = setInterval(nextProject, 10000);
}

function stopAutoPlay() {
    clearInterval(autoPlayInterval);
}

// Inicia o auto-play
startAutoPlay();

// Para o auto-play quando o usuário interage
document.addEventListener('click', () => {
    stopAutoPlay();
    setTimeout(startAutoPlay, 20000); // Reinicia após 10 segundos
});


// Preload das imagens para melhor performance
function preloadImages() {
    const imageUrls = [
        'images/project-1.png',
        'images/project-2.png',
        'images/project-3.jpg',
        'images/project-4.jpg',
        'images/tech-logos.png'
    ];
    
    imageUrls.forEach(url => {
        const img = new Image();
        img.src = url;
    });
}

// Inicialização
document.addEventListener('DOMContentLoaded', () => {
    preloadImages();
    
    // Adiciona animação de entrada
    setTimeout(() => {
        document.body.classList.add('loaded');
    }, 100);
});

// Smooth scroll para elementos (se necessário)
function smoothScroll(target) {
    target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
    });
}

// Função para detectar se o usuário está em dispositivo móvel
function isMobile() {
    return window.innerWidth <= 768;
}

// Ajustes para dispositivos móveis
if (isMobile()) {
    // Adiciona suporte a gestos de swipe
    let startX = 0;
    let endX = 0;
    
    document.addEventListener('touchstart', (e) => {
        startX = e.touches[0].clientX;
    });
    
    document.addEventListener('touchend', (e) => {
        endX = e.changedTouches[0].clientX;
        handleSwipe();
    });
    
    function handleSwipe() {
        const swipeThreshold = 50;
        const diff = startX - endX;
        
        if (Math.abs(diff) > swipeThreshold) {
            if (diff > 0) {
                // Swipe left - próximo projeto
                nextProject();
            } else {
                // Swipe right - projeto anterior
                prevProject();
            }
        }
    }
}

