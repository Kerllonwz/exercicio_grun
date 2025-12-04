# Exercício Grunt - Módulo 17

Projeto de automação de tarefas com **Grunt** para compilação LESS e compressão de JavaScript.

## 📋 Descrição

Este exercício demonstra o uso do Grunt para automatizar tarefas comuns de desenvolvimento front-end:

- ✅ **Compilação LESS** - Convertendo arquivos LESS para CSS (desenvolvimento e produção)
- ✅ **Compressão JavaScript** - Minificação e ofuscação de código JS
- ✅ **Watch** - Observação automática de mudanças nos arquivos

## 📁 Estrutura do Projeto

```
17_Automatize_Grunt/
├── src/
│   ├── less/
│   │   ├── variables.less
│   │   ├── mixins.less
│   │   ├── reset.less
│   │   ├── layout.less
│   │   ├── header.less
│   │   ├── sections.less
│   │   ├── components.less
│   │   ├── footer.less
│   │   ├── animations.less
│   │   └── styles.less
│   └── js/
│       ├── utils.js
│       ├── dom.js
│       └── app.js
├── dist/
│   ├── css/
│   │   └── styles.css
│   └── js/
│       ├── scripts.js
│       └── scripts.min.js
├── Gruntfile.js
├── package.json
├── .gitignore
└── README.md
```

## 🛠️ Tarefas Grunt Disponíveis

### 1. `npm start` - Tarefa Padrão
Executa compilação LESS (desenvolvimento) + Compressão JS

```bash
npm start
```

### 2. `npm run build` - Build para Produção
Executa compilação LESS (comprimido) + Compressão JS (minificado)

```bash
npm run build
```

### 3. `npm run dev` - Modo Desenvolvimento
Executa tarefas padrão + Watch (observa mudanças em tempo real)

```bash
npm run dev
```

### 4. `npm run compile-less` - Apenas LESS
Compila apenas arquivos LESS (desenvolvimento)

```bash
npm run compile-less
```

### 5. `npm run compress-js` - Apenas JavaScript
Comprime apenas arquivos JavaScript

```bash
npm run compress-js
```

## 📦 Plugins Utilizados

- **grunt-contrib-less** - Compilação LESS para CSS
- **grunt-contrib-uglify** - Minificação e ofuscação JS
- **grunt-contrib-watch** - Observação de mudanças

## 🚀 Como Usar

### 1. Instalar dependências
```bash
npm install
```

### 2. Executar Grunt
```bash
npm start
```

### 3. Modo desenvolvimento com Watch
```bash
npm run dev
```

## 📝 Configurações LESS

- **Desenvolvimento**: Source maps ativados, não comprimido
- **Produção**: Comprimido e otimizado

## 📦 Configurações JavaScript

- **Desenvolvimento**: Formatado para leitura, sem compressão
- **Produção**: Minificado com mangle e compress habilitados

## ✨ Recursos

- Modularização LESS com partial files
- Variáveis e mixins LESS reutilizáveis
- Multiple arquivos JS concatenados
- Source maps para debugging
- Watch automático em desenvolvimento

## 📄 Licença

MIT

## 👨‍💻 Autor

EBAC Student - Curso Front-end
