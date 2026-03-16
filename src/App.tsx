import { useState, useEffect } from 'react';
import styled from 'styled-components';
import Header from './components/Header/Header';
import ProductCard from './components/ProductCard/ProductCard';
import Cart from './components/Cart/Cart';
import { Product } from './types';

// Estilos principais
const AppContainer = styled.div`
  min-height: 100vh;
  background-color:rgb(255, 255, 255);
`;

const Main = styled.main`
  max-width: 1400px;
  margin: 0 auto;
  padding: 2rem;
`;

const PageTitle = styled.h1`
  font-size: 2.5rem;
  color:rgb(0, 0, 0);
  text-align: center;
  margin-bottom: 0.5rem;
`;

const Subtitle = styled.p`
  text-align: center;
  color:rgb(85, 86, 86);
  font-size: 1.1rem;
  margin-bottom: 2rem;
`;

const Filters = styled.div`
  display: flex;
  justify-content: center;
  gap: 1rem;
  margin-bottom: 2rem;
  flex-wrap: wrap;
`;

const FilterBtn = styled.button<{ $active: boolean }>`
  padding: 0.7rem 1.5rem;
  border: 2px solid ${props => props.$active ? '#3498db' : '#ddd'};
  background-color: ${props => props.$active ? '#3498db' : 'white'};
  color: ${props => props.$active ? 'white' : '#2c3e50'};
  border-radius: 25px;
  cursor: pointer;
  font-weight: 600;
  text-transform: capitalize;
  
  &:hover {
    border-color:rgb(5, 5, 5);
  }
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 2rem;
`;

const Loading = styled.div`
  text-align: center;
  padding: 4rem 2rem;
  color: #7f8c8d;
  font-size: 1.2rem;
`;

function App() {
  // Estados do app
  const [products, setProducts] = useState<Product[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [cart, setCart] = useState<Product[]>([]);
  const [showCart, setShowCart] = useState(false);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState<string>('all');
  const [categories, setCategories] = useState<string[]>([]);

  // Carrega os produtos quando o app inicia
  useEffect(() => {
    // Pega os produtos da API
    fetch('https://fakestoreapi.com/products')
      .then(response => response.json())
      .then(data => {
        setProducts(data);
        setFilteredProducts(data);
        
        // Pega todas as categorias
        const cats = data.map((p: Product) => p.category);
        const uniqueCats: string[] = Array.from(new Set<string>(cats));
        setCategories(['all', ...uniqueCats]);
        
        setLoading(false);
      })
      .catch(error => {
        console.error('Erro:', error);
        setLoading(false);
      });
  }, []);

  // Carrega o carrinho do localStorage
  useEffect(() => {
    const saved = localStorage.getItem('cart');
    if (saved) {
      setCart(JSON.parse(saved));
    }
  }, []);

  // Salva o carrinho no localStorage sempre que mudar
  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);

  // Filtra produtos por categoria
  useEffect(() => {
    if (category === 'all') {
      setFilteredProducts(products);
    } else {
      const filtered = products.filter(p => p.category === category);
      setFilteredProducts(filtered);
    }
  }, [category, products]);

  // Adiciona produto no carrinho
  const addToCart = (product: Product) => {
    // Verifica se o produto já está no carrinho
    const exists = cart.find(item => item.id === product.id);
    
    if (exists) {
      // Se já existe, aumenta a quantidade
      const updated = cart.map(item =>
        item.id === product.id
          ? { ...item, quantity: (item.quantity || 1) + 1 }
          : item
      );
      setCart(updated);
    } else {
      // Se não existe, adiciona com quantidade 1
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  // Remove produto do carrinho
  const removeFromCart = (id: number) => {
    const updated = cart.filter(item => item.id !== id);
    setCart(updated);
  };

  // Atualiza quantidade
  const updateQuantity = (id: number, qty: number) => {
    if (qty <= 0) {
      removeFromCart(id);
      return;
    }
    
    const updated = cart.map(item =>
      item.id === id ? { ...item, quantity: qty } : item
    );
    setCart(updated);
  };

  // Conta total de itens no carrinho
  const getTotalItems = () => {
    return cart.reduce((total, item) => total + (item.quantity || 1), 0);
  };

  if (loading) {
    return (
      <AppContainer>
        <Header cartCount={0} onCartClick={() => {}} />
        <Main>
          <Loading>Carregando produtos...</Loading>
        </Main>
      </AppContainer>
    );
  }

  return (
    <AppContainer>
      <Header 
        cartCount={getTotalItems()} 
        onCartClick={() => setShowCart(!showCart)} 
      />
      
      <Main>
        <PageTitle>Produtos em Destaque</PageTitle>
        <Subtitle>Encontre os melhores produtos</Subtitle>
        
        {/* Botões de filtro */}
        <Filters>
          {categories.map(cat => (
            <FilterBtn
              key={cat}
              $active={category === cat}
              onClick={() => setCategory(cat)}
            >
              {cat === 'all' ? 'Todos' : cat}
            </FilterBtn>
          ))}
        </Filters>
        
        {/* Grid de produtos */}
        <Grid>
          {filteredProducts.map(product => (
            <ProductCard
              key={product.id}
              product={product}
              onAdd={addToCart}
            />
          ))}
        </Grid>
      </Main>

      {/* Carrinho */}
      <Cart
        show={showCart}
        items={cart}
        onClose={() => setShowCart(false)}
        onRemove={removeFromCart}
        onUpdateQty={updateQuantity}
      />
    </AppContainer>
  );
}

export default App;