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

## Galeria de obras

Edite `assets/js/obras.js` e adicione um item por obra. Dá para usar posts do Instagram, fotos salvas no site ou os dois:

```js
// Post do Instagram (perfil público): basta o link do post
{ instagram: "https://www.instagram.com/p/CODIGO/", servico: "Pintura" },

// Foto salva em assets/obras/
{ foto: "assets/obras/banheiro-mooca.jpg", titulo: "Banheiro completo", local: "Mooca, SP", servico: "Pisos e azulejos" },
```
A seção "Obras entregues" e o link "Obras" do menu só aparecem quando houver pelo menos um item.
Se houver serviços diferentes, aparecem filtros por serviço.

## Rodar localmente

```
python3 -m http.server 8000
```
e abrir http://localhost:8000

## Publicar na Hostinger

Envie todo o conteúdo do repositório para a pasta `public_html` (Gerenciador de Arquivos ou Git da Hostinger).
