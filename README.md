# 🔴 Pokédex Interativa

Uma Pokédex moderna e interativa construída com HTML, CSS e JavaScript vanilla, utilizando a [PokéAPI](https://pokeapi.co/).

![Pokédex Preview](https://via.placeholder.com/600x400/ff4757/ffffff?text=Pok%C3%A9dex)

## ✨ Funcionalidades

- 🔍 **Busca por nome ou número** do Pokémon
- ⬅️➡️ **Navegação** entre Pokémons com botões ou teclado
- 🎲 **Pokémon aleatório** - Descubra novos Pokémons
- ✨ **Modo Shiny** - Visualize versões brilhantes
- ❤️ **Sistema de favoritos** - Salve seus Pokémons preferidos
- 🎨 **Design responsivo** - Funciona em qualquer dispositivo
- ⌨️ **Controles por teclado**:
  - `←` `→` Navegar entre Pokémons
  - `Espaço` Pokémon aleatório
  - `F` Favoritar/desfavoritar

## 🛠️ Tecnologias Utilizadas

- **HTML5** - Estrutura semântica
- **CSS3** - Estilização moderna com Flexbox e Grid
- **JavaScript ES6+** - Funcionalidades interativas
- **PokéAPI** - Dados dos Pokémons
- **LocalStorage** - Persistência de favoritos

## 🚀 Como Usar

1. Clone o repositório:
   ```bash
   git clone https://github.com/seu-usuario/pokedex.git
   ```

2. Navegue até o diretório:
   ```bash
   cd pokedex
   ```

3. Abra o arquivo `index.html` no seu navegador ou use um servidor local:
   ```bash
   # Opção 1: Abrir diretamente
   # Clique duas vezes no index.html
   
   # Opção 2: Servidor Python
   python -m http.server 8000
   
   # Opção 3: Servidor Node.js (se tiver o http-server instalado)
   npx http-server
   ```

4. Acesse `http://localhost:8000` no seu navegador

## 🎮 Como Jogar

1. **Pesquisar**: Digite o nome ou número do Pokémon na caixa de busca
2. **Navegar**: Use os botões "Prev" e "Next" ou as setas do teclado
3. **Aleatório**: Clique no botão "🎲 Random" ou pressione Espaço
4. **Shiny**: Clique no botão "✨ Shiny" para ver versões brilhantes
5. **Favoritar**: Clique no coração ♡ ou pressione F

## 📁 Estrutura do Projeto

```
pokedex/
├── index.html          # Página principal
├── css/
│   └── style.css      # Estilos da aplicação
├── js/
│   └── script.js      # Lógica da aplicação
├── imagens/
│   └── pokedex.png    # Imagem de fundo da Pokédex
├── favicons/
│   └── favicon-16x16.png
└── README.md          # Este arquivo
```

## 🌟 Funcionalidades Avançadas

### Sistema de Favoritos
- Os Pokémons favoritos são salvos no navegador
- Persiste entre sessões
- Visual diferenciado para favoritos

### Modo Shiny
- Alterna entre versões normais e shiny
- Busca por sprites animados quando disponíveis
- Fallback para sprites estáticos

### Navegação Inteligente
- Limites de navegação (1-1010)
- Prevenção de erros de API
- Loading states suaves

## 🤝 Contribuindo

1. Faça um fork do projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📝 Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.

## 🙏 Agradecimentos

- [PokéAPI](https://pokeapi.co/) - pelos dados dos Pokémons
- [Google Fonts](https://fonts.google.com/) - pela fonte Oxanium
- Comunidade Pokémon - pela inspiração

## 📱 Demo

🌐 **[Ver Demo ao Vivo](https://seu-usuario.github.io/pokedex)**

---

⭐ Se você gostou deste projeto, não esqueça de dar uma estrela!