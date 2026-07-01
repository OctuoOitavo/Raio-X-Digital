# Raio-X Digital

**TCC — Cidadania Digital 2026**

Site online: `https://SEU-USUARIO.github.io/NOME-DO-REPOSITORIO/` *(atualizar após publicar no GitHub Pages)*

## Objetivo do site

Conscientizar a comunidade escolar (estudantes, professores e famílias) sobre:

1. **Como identificar mídias manipuladas por IA (deepfakes)** — sinais visuais e sonoros que ajudam a reconhecer vídeos, áudios e imagens sintéticos.
2. **Os perigos das fake news automatizadas** — como bots e algoritmos aceleram a propagação de desinformação, e como checar uma notícia antes de compartilhar.
3. **Boas práticas de segurança na internet** — hábitos simples de privacidade, senhas e reação diante de golpes digitais.

O site também traz um **quiz interativo** ("Real ou Fake?") com casos baseados em situações reais, para exercitar o que foi aprendido.

## Tecnologias

Construído **apenas** com HTML5, CSS3 e JavaScript puro (Vanilla JS) — sem frameworks, bibliotecas de UI ou geradores automáticos de site — publicado via GitHub Pages, conforme exigido pelas regras técnicas do trabalho.

```
tcc-site/
├── index.html          → página inicial (com scanner interativo de sinais de deepfake)
├── deepfakes.html       → como identificar mídia manipulada por IA
├── fake-news.html       → como a desinformação automatizada se espalha
├── seguranca.html       → boas práticas de segurança na internet
├── quiz.html            → quiz interativo "Real ou Fake?"
├── sobre.html           → sobre o projeto / TCC
├── css/style.css        → estilos (design system do projeto)
├── js/main.js           → menu mobile + interação do scanner
└── js/quiz.js           → lógica do quiz
```

## Uso de Inteligência Artificial

Este projeto foi desenvolvido com apoio da IA **Claude (Anthropic)**, usada como ferramenta de apoio ao estudante para gerar a estrutura do site, os textos explicativos, os estilos (CSS) e a lógica de interação (JavaScript), a partir de um briefing fornecido pelo autor do TCC. Todo o conteúdo gerado foi revisado antes da publicação.

**Prompt original utilizado (comando exato dado à IA):**

> boa tarde claude, no momento preciso criar um site para um TCC que tem o objetivo do site é conscientizar a comunidade escolar sobre como identificar mídias manipuladas por IA (deepfakes), os perigos das fake news automatizadas e boas práticas de segurança na internet. Regras Técnicas Obrigatórias
> Para que seu projeto seja avaliado, você deve seguir estritamente os seguintes critérios: Linguagens Permitidas: Use apenas HTML5, CSS3 e JavaScript (Vanilla). É proibido o uso de qualquer outra linguagem, framework ou construtores automáticos. O projeto deve ser publicado no GitHub (usando o GitHub Pages para deixar o site online). Tag Obrigatória: Você DEVE adicionar a tag #cidadaniadigital2026 nos tópicos (topics) do seu repositório. Sem essa tag correta, o projeto não será localizado e sua nota será prejudicada! Documentação: O arquivo README.md do seu repositório deve conter o título do projeto, o objetivo do site e, caso tenha usado Inteligência Artificial (como o ChatGPT ou Canva) para gerar textos ou imagens, você deve colar o prompt/comando exato que utilizou

*(Se você editar textos ou pedir ajustes adicionais à IA depois deste ponto, cole aqui os novos prompts utilizados, mantendo o histórico completo.)*

Nenhuma imagem foi gerada por IA de geração de imagem: as ilustrações do site são SVGs desenhados diretamente em código (vetorial), sem uso de fotos reais ou de ferramentas como Canva/Midjourney/DALL-E.

## Como publicar no GitHub Pages

1. Crie um repositório novo no GitHub (por exemplo, `raio-x-digital`).
2. Envie todos os arquivos desta pasta para o repositório:
   ```bash
   git init
   git add .
   git commit -m "Primeira versão do Raio-X Digital"
   git branch -M main
   git remote add origin https://github.com/SEU-USUARIO/raio-x-digital.git
   git push -u origin main
   ```
3. No repositório do GitHub, vá em **Settings → Pages**, selecione a branch `main` e a pasta `/ (root)`, e salve.
4. Aguarde alguns minutos e acesse o link gerado (`https://SEU-USUARIO.github.io/raio-x-digital/`).
5. Ainda em **Settings**, na página principal do repositório, clique na engrenagem ao lado de "About" e adicione o tópico **`cidadaniadigital2026`** (sem `#`, o GitHub adiciona automaticamente).
6. Atualize o link do site no topo deste README.

## Licença de uso

Projeto acadêmico, sem fins lucrativos, desenvolvido para fins educacionais.
