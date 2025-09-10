# Portfólio Interativo

Um portfólio moderno e interativo desenvolvido com HTML, CSS e JavaScript puro, inspirado no design original de apresentação de produtos, mas adaptado para mostrar projetos de programação.

## 🚀 Funcionalidades

- **Navegação Dinâmica**: Navegue entre 4 projetos diferentes usando as setas ou indicadores
- **Animações Suaves**: Transições e animações CSS modernas para uma experiência visual atrativa
- **Design Responsivo**: Funciona perfeitamente em desktop, tablet e mobile
- **Páginas de Detalhes**: Cada projeto tem sua própria página com informações completas
- **Suporte a Gestos**: Navegação por swipe em dispositivos móveis
- **Navegação por Teclado**: Use as setas do teclado para navegar

## 🎨 Características do Design

- **Cores Dinâmicas**: Cada projeto tem sua própria paleta de cores
- **Tipografia Moderna**: Fontes responsivas que se adaptam ao tamanho da tela
- **Efeitos Visuais**: Hover effects, sombras e gradientes para um visual profissional
- **Indicadores Visuais**: Pontos indicadores na parte inferior para mostrar o projeto atual

## 📁 Estrutura do Projeto

```
portfolio/
├── index.html              # Página principal do portfólio
├── css/
│   ├── style.css           # Estilos da página principal
│   └── project-details.css # Estilos da página de detalhes
├── js/
│   ├── scripts.js          # JavaScript da página principal
│   └── project-details.js  # JavaScript da página de detalhes
├── images/
│   ├── project-1.jpg       # Imagem do projeto 1
│   ├── project-2.jpg       # Imagem do projeto 2
│   ├── project-3.jpg       # Imagem do projeto 3
│   ├── project-4.jpg       # Imagem do projeto 4
│   ├── tech-logos.png      # Logos das tecnologias
│   ├── flow-1.jpg          # Imagem do fluxo visual 1
│   ├── flow-2.jpg          # Imagem do fluxo visual 2
│   ├── flow-3.jpg          # Imagem do fluxo visual 3
│   └── flow-4.jpg          # Imagem do fluxo visual 4
├── projects/
│   └── project-details.html # Template da página de detalhes
└── README.md               # Este arquivo
```

## 🛠️ Tecnologias Utilizadas

- **HTML5**: Estrutura semântica e acessível
- **CSS3**: Flexbox, Grid, animações e responsividade
- **JavaScript ES6+**: Funcionalidades interativas e navegação dinâmica
- **LocalStorage**: Armazenamento de dados dos projetos

## 🚀 Como Usar

O projeto foi desenvolvido para ser uma aplicação front-end, tente abrir através do arquivo index.html, caso não carregue dessa forma, siga o passo a passo:

1. **Visualização Local**:
   ```bash
   # Navegue até a pasta do projeto
   cd portfolio
   
   # Inicie um servidor HTTP local
   python3 -m http.server 8000
   
   # Abra no navegador
   http://localhost:8000
   ```

2. **Personalização dos Projetos**:
   - Edite o arquivo `js/scripts.js`
   - Modifique o objeto `projectsData` com suas informações
   - Substitua as imagens na pasta `images/`

## 📝 Personalizando o Conteúdo

### Alterando Informações dos Projetos

No arquivo `js/scripts.js`, encontre o objeto `projectsData` e modifique:

```javascript
const projectsData = {
    1: {
        title: "Seu Projeto",
        description: "Descrição breve do projeto",
        fullDescription: "Descrição completa...",
        techStack: "React • Node.js • MongoDB",
        technologies: ["React", "Node.js", "MongoDB"],
        videoUrl: "https://www.youtube.com/embed/SEU_VIDEO",
        liveUrl: "https://seu-projeto.com",
        githubUrl: "https://github.com/usuario/projeto",
        images: [
            { src: "../images/flow-1.jpg", caption: "Descrição da imagem" }
        ]
    }
    // ... outros projetos
};
```

### Alterando Cores dos Projetos

No arquivo `index.html`, modifique o atributo `style="--background: #cor"`:

```html
<div class="item active" style="--background: #sua-cor" data-project="1">
```

### Substituindo Imagens

1. Substitua as imagens na pasta `images/`
2. Mantenha os mesmos nomes ou atualize as referências no código
3. Recomenda-se usar imagens com proporção 16:9 para melhor visualização

## 🎯 Funcionalidades Avançadas

- **Auto-play**: Descomente o código no final do `scripts.js` para ativar
- **Preload de Imagens**: Melhora a performance carregando imagens antecipadamente
- **Modal de Imagens**: Clique nas imagens da galeria para visualização ampliada
- **Animações de Entrada**: Elementos aparecem gradualmente conforme o scroll

## 📱 Responsividade

O portfólio é totalmente responsivo e inclui:

- **Desktop**: Layout completo com todas as funcionalidades
- **Tablet**: Adaptação dos tamanhos e espaçamentos
- **Mobile**: Navegação por gestos e interface otimizada para toque

## 🔧 Melhorias Futuras

- [ ] Adicionar mais projetos dinamicamente
- [ ] Implementar filtros por tecnologia
- [ ] Adicionar modo escuro/claro
- [ ] Integração com APIs do GitHub
- [ ] Sistema de comentários
- [ ] Analytics de visualizações

## 📞 Contato - (85) 98226-1735

Para dúvidas ou sugestões sobre este portfólio, entre em contato através dos links disponíveis na página de detalhes dos projetos.

---

**Desenvolvido por Ramiriz Nóbrega**

