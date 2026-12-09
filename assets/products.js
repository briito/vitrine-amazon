/* CADASTRO MANUAL DE PRODUTOS
 * Adicione objetos no array abaixo. Exemplo (remova os comentários e use dados reais):
 * {
 *   id: 'produto-001',
 *   nome: 'Nome do produto',
 *   categoria: 'Casa e Cozinha',
 *   imagem: 'assets/imagens/produto-001.webp',
 *   link: 'https://LINK-DE-AFILIADO-VALIDO',
 *   destaque: true
 * }
 * Use apenas links de associado válidos e imagens autorizadas. Não exiba preços nos cards.
 */
window.PRODUTOS = [
  {
    id: 'teste-001',
    nome: 'Produto Teste 1 — apenas teste de layout',
    categoria: 'Casa e Cozinha',
    imagem: 'assets/imagens/teste-1a.svg',
    imagens: [
      'assets/imagens/teste-1a.svg',
      'assets/imagens/teste-1b.svg'
    ],
    link: 'https://www.amazon.com.br/'
  },
  {
    id: 'teste-002',
    nome: 'Produto Teste 2 — apenas teste de layout',
    categoria: 'Tecnologia e Eletrônicos',
    imagem: 'assets/imagens/teste-2a.svg',
    imagens: [
      'assets/imagens/teste-2a.svg',
      'assets/imagens/teste-2b.svg'
    ],
    link: 'https://www.amazon.com.br/'
  }
];
window.CATEGORIAS = ['Todos', 'Casa e Cozinha', 'Tecnologia e Eletrônicos', 'Beleza e Cuidados', 'Pets', 'Celular e Acessórios', 'Ferramentas'];
