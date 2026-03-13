import { useState, useEffect } from 'react';
import styled from 'styled-components';
import ProductCard from '../../components/ProductCard/ProductCard';
import { Product } from '../../types';
import { getAllProducts } from '../../Services/Api';

const HomeContainer = styled.div`
  max-width: 1400px;
  margin: 0 auto;
  padding: 2rem;
`;

const PageTitle = styled.h1`
  font-size: 2.5rem;
  color: #2c3e50;
  text-align: center;
  margin-bottom: 0.5rem;
`;

const PageSubtitle = styled.p`
  text-align: center;
  color: #7f8c8d;
  font-size: 1.1rem;
  margin-bottom: 2rem;
`;

const FilterContainer = styled.div`
  display: flex;
  justify-content: center;
  gap: 1rem;
  margin-bottom: 2rem;
  flex-wrap: wrap;
`;

const FilterButton = styled.button<{ $active: boolean }>`
  padding: 0.7rem 1.5rem;
  border: 2px solid ${props => props.$active ? '#3498db' : '#ddd'};
  background-color: ${props => props.$active ? '#3498db' : 'white'};
  color: ${props => props.$active ? 'white' : '#2c3e50'};
  border-radius: 25px;
  cursor: pointer;
  font-weight: 600;
  text-transform: capitalize;
  transition: all 0.3s ease;
  
  &:hover {
    border-color: #3498db;
  }
`;

const ProductGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 2rem;
  
  @media (max-width: 768px) {
    grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
    gap: 1.5rem;
  }
`;

const LoadingContainer = styled.div`
  text-align: center;
  padding: 4rem 2rem;
  color: #7f8c8d;
  font-size: 1.2rem;
`;

interface HomeProps {
  onAddToCart: (product: Product) => void;
}

function Home({ onAddToCart }: HomeProps) {
  // Estados
  const [products, setProducts] = useState<Product[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [categories, setCategories] = useState<string[]>([]);

  // Carrega produtos da API quando o componente monta
  useEffect(() => {
    const loadProducts = async () => {
      try {
        const data = await getAllProducts();
        setProducts(data);
        setFilteredProducts(data);

        // Extrai categorias únicas
        const uniqueCategories: string[] = Array.from(
          new Set(data.map((p: Product) => p.category))
        );
        setCategories(['all', ...uniqueCategories]);
        
        setLoading(false);
      } catch (error) {
        console.error('Erro ao carregar produtos:', error);
        setLoading(false);
      }
    };

    loadProducts();
  }, []);

  // Filtra produtos quando a categoria muda
  useEffect(() => {
    if (selectedCategory === 'all') {
      setFilteredProducts(products);
    } else {
      setFilteredProducts(
        products.filter(p => p.category === selectedCategory)
      );
    }
  }, [selectedCategory, products]);

  if (loading) {
    return (
      <HomeContainer>
        <LoadingContainer>Carregando produtos...</LoadingContainer>
      </HomeContainer>
    );
  }

  return (
    <HomeContainer>
      <PageTitle>Produtos em Destaque</PageTitle>
      <PageSubtitle>Encontre os melhores produtos com os melhores preços</PageSubtitle>
      
      {/* Filtros de categoria */}
      <FilterContainer>
        {categories.map(category => (
          <FilterButton
            key={category}
            $active={selectedCategory === category}
            onClick={() => setSelectedCategory(category)}
          >
            {category === 'all' ? 'Todos' : category}
          </FilterButton>
        ))}
      </FilterContainer>
      
      {/* Grid de produtos */}
      <ProductGrid>
        {filteredProducts.map(product => (
          <ProductCard
            key={product.id}
            product={product}
            onAdd={onAddToCart}
          />
        ))}
      </ProductGrid>
    </HomeContainer>
  );
}

export default Home;