# Company Reformas e Acabamentos

Site institucional da Company Reformas e Acabamentos (Rogério).
HTML, CSS e JavaScript puros, sem etapa de build: dá para hospedar na Hostinger, no GitHub Pages ou em qualquer hospedagem estática.

## Estrutura

```
index.html              página única
assets/css/style.css    estilos (cores da marca no topo do arquivo)
assets/js/main.js       trena do topo, galeria e formulário que abre o WhatsApp
assets/js/obras.js      lista de fotos das obras
assets/obras/           coloque aqui as fotos das obras
assets/img/             logos (grafite e branco), marca e ícones
```

## Adicionar fotos de obras

1. Salve as fotos em `assets/obras/` (JPG, até ~1600px de largura).
2. Adicione uma linha por foto em `assets/js/obras.js`:
   ```js
   { foto: "assets/obras/banheiro-mooca.jpg", titulo: "Banheiro completo", local: "Mooca, SP", servico: "Pisos e azulejos" },
   ```
A seção "Obras entregues" e o link "Obras" do menu só aparecem quando houver pelo menos uma foto.
Se as fotos tiverem serviços diferentes, aparecem filtros por serviço.

## Rodar localmente

```
python3 -m http.server 8000
```
e abrir http://localhost:8000

## Publicar na Hostinger

Envie todo o conteúdo do repositório para a pasta `public_html` (Gerenciador de Arquivos ou Git da Hostinger).
