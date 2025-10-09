# 📋 Instruções para Personalização do Portfólio

Este documento contém instruções detalhadas sobre como personalizar o portfólio com seus próprios projetos e informações.

## 🎯 Alterando os Projetos

### 1. Modificando Títulos e Descrições

Abra o arquivo `js/scripts.js` e localize o objeto `projectsData`. Para cada projeto (1, 2, 3, 4), você pode alterar:

```javascript
const projectsData = {
    1: {
        title: "SEU TÍTULO AQUI",                    // Título que aparece na tela principal
        description: "Sua descrição breve aqui",     // Descrição que aparece na tela principal
        fullDescription: "Descrição completa...",    // Descrição completa na página de detalhes
        techStack: "React • Node.js • MongoDB",      // Tecnologias (formato curto)
        technologies: ["React", "Node.js"],          // Lista de tecnologias (para badges)
        videoUrl: "https://youtube.com/embed/...",   // Link do vídeo do YouTube
        liveUrl: "https://seu-projeto.com",          // Link do projeto online
        githubUrl: "https://github.com/usuario/...", // Link do GitHub
        images: [                                     // Imagens do fluxo visual
            { src: "../images/flow-1.jpg", caption: "Descrição da tela" }
        ]
    }
};
```

### 2. Alterando as Cores de Fundo

No arquivo `index.html`, cada projeto tem uma cor de fundo definida. Altere o valor da propriedade `--background`:

```html
<!-- Projeto 1 - Azul -->
<div class="item active" style="--background: #2563eb" data-project="1">

<!-- Projeto 2 - Vermelho -->
<div class="item" style="--background: #dc2626" data-project="2">

<!-- Projeto 3 - Verde -->
<div class="item" style="--background: #059669" data-project="3">

<!-- Projeto 4 - Roxo -->
<div class="item" style="--background: #7c3aed" data-project="4">
```

**Sugestões de cores:**
- Azul: `#2563eb`, `#3b82f6`, `#1d4ed8`
- Verde: `#059669`, `#10b981`, `#047857`
- Vermelho: `#dc2626`, `#ef4444`, `#b91c1c`
- Roxo: `#7c3aed`, `#8b5cf6`, `#6d28d9`
- Laranja: `#ea580c`, `#f97316`, `#c2410c`

## 🖼️ Substituindo as Imagens

### 1. Imagens dos Projetos (Tela Principal)

Substitua os arquivos na pasta `images/`:
- `project-1.jpg` - Imagem do primeiro projeto
- `project-2.jpg` - Imagem do segundo projeto  
- `project-3.jpg` - Imagem do terceiro projeto
- `project-4.jpg` - Imagem do quarto projeto

**Recomendações:**
- Formato: JPG ou PNG
- Proporção: 16:9 (landscape)
- Resolução: 800x450px ou superior
- Tamanho: Máximo 500KB para melhor performance

### 2. Imagens do Fluxo Visual (Página de Detalhes)

Substitua os arquivos:
- `flow-1.jpg` - Primeira tela do fluxo
- `flow-2.jpg` - Segunda tela do fluxo
- `flow-3.jpg` - Terceira tela do fluxo
- `flow-4.jpg` - Quarta tela do fluxo

### 3. Logo das Tecnologias

O arquivo `tech-logos.png` contém os logos das linguagens de programação. Você pode:
- Manter o arquivo atual (contém logos variados)
- Substituir por uma imagem personalizada
- Criar uma nova imagem com os logos específicos dos seus projetos

## 🎬 Configurando Vídeos do YouTube

Para cada projeto, você pode adicionar um vídeo demonstrativo:

1. Faça upload do vídeo no YouTube
2. Copie o ID do vídeo (parte após `watch?v=`)
3. Use o formato: `https://www.youtube.com/embed/ID_DO_VIDEO`

Exemplo:
```javascript
videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ"
```

## 🔗 Configurando Links

### Links do Projeto Online
```javascript
liveUrl: "https://meu-projeto.vercel.app"
```

### Links do GitHub
```javascript
githubUrl: "https://github.com/meuusuario/meu-projeto"
```

## 📝 Personalizando Textos

### Título do Site
No arquivo `index.html`, altere:
```html
<title>Meu Portfólio</title>
```

### Textos da Página de Detalhes
No arquivo `projects/project-details.html`, você pode personalizar textos fixos como:
- Título da página
- Labels dos botões
- Textos das seções

## 🎨 Customizações Avançadas

### 1. Alterando Animações
No arquivo `css/style.css`, você pode modificar:
- Duração das animações (propriedade `animation-duration`)
- Tipo de transição (propriedade `transition`)
- Efeitos de hover

### 2. Adicionando Mais Projetos
Para adicionar um 5º projeto:

1. **HTML**: Adicione um novo item no `index.html`
2. **CSS**: Ajuste se necessário
3. **JavaScript**: Adicione o projeto no `projectsData`
4. **Indicadores**: Adicione um novo indicador

### 3. Modificando Layout Mobile
No arquivo `css/style.css`, procure por `@media (max-width: 768px)` para ajustar o layout mobile.

## 🚀 Testando as Alterações

Após fazer as modificações:

1. Salve todos os arquivos
2. Atualize o navegador (F5 ou Ctrl+R)
3. Teste a navegação entre projetos
4. Teste o clique nas imagens para ir aos detalhes
5. Verifique se os links estão funcionando

## ❗ Dicas Importantes

1. **Backup**: Sempre faça backup antes de modificar
2. **Nomes de Arquivo**: Mantenha os nomes originais ou atualize todas as referências
3. **Tamanho das Imagens**: Otimize as imagens para web
4. **Teste em Dispositivos**: Verifique em desktop, tablet e mobile
5. **Validação**: Teste todos os links antes de publicar

## 🆘 Problemas Comuns

### Imagem não aparece
- Verifique se o nome do arquivo está correto
- Confirme se a imagem está na pasta `images/`
- Verifique se o formato é suportado (JPG, PNG)

### Navegação não funciona
- Verifique se não há erros no console do navegador (F12)
- Confirme se o JavaScript está carregando corretamente

### Layout quebrado no mobile
- Teste em diferentes tamanhos de tela
- Verifique as media queries no CSS

---

**💡 Dica**: Use as ferramentas de desenvolvedor do navegador (F12) para debugar problemas e testar modificações em tempo real!

