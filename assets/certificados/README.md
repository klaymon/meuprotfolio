# Pasta de Certificados

Adicione aqui as imagens (JPG, PNG) ou PDFs dos seus certificados.

## Como adicionar novos certificados

1. Coloque a imagem ou PDF nesta pasta
2. Edite o `index.html` e adicione um novo card na seção `#certificados` seguindo a estrutura:

```html
<article class="certificado-card" data-certificate-type="image" data-certificate-src="assets/certificados/seu-arquivo.jpg">
  <div class="certificado-thumb">
    <img src="assets/certificados/seu-arquivo.jpg" alt="Nome do curso" loading="lazy" />
    <button type="button" class="certificado-expand" aria-label="Ampliar certificado">...</button>
  </div>
  <div class="certificado-info">
    <h3>Nome do Curso</h3>
    <p class="certificado-meta"><strong>Instituição:</strong> Nome da plataforma</p>
    <p class="certificado-meta"><strong>Carga Horária:</strong> XXh</p>
    <p class="certificado-meta"><strong>Conclusão:</strong> Mês Ano</p>
    <a href="assets/certificados/seu-arquivo.pdf" target="_blank" class="btn-certificado">Ver Certificado</a>
  </div>
</article>
```

- Use `data-certificate-type="image"` para imagens (abre no modal ao clicar no ícone expandir)
- Use `data-certificate-type="pdf"` para PDFs (abre em nova aba)
- Para link de validação, adicione um segundo botão com a URL de verificação
