import styled from 'styled-components';
import type { Product } from '../../types';

const Card = styled.div`
  background: white;
  border-radius: 12px;
  padding: 1.5rem;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;
  display: flex;
  flex-direction: column;
  height: 100%;
 
  &:hover {
    transform: translateY(-8px);
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15);
  }
`;
 
const ImageContainer = styled.div`
  width: 100%;
  height: 250px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 1rem;
  background-color: #f8f8f8;
  border-radius: 8px;
  overflow: hidden;
`;
 
const ProductImage = styled.img`
  max-width: 100%;
  max-height: 100%;
  object-fit: contain;
  padding: 1rem;
`;
 
const ProductInfo = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
`;
 
const ProductTitle = styled.h3`
  font-size: 1.1rem;
  color: #333;
  margin: 0 0 0.5rem 0;
  line-height: 1.4;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  min-height: 2.8rem;
`;
 
const ProductCategory = styled.span`
  font-size: 0.85rem;
  color: #888;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  margin-bottom: 0.5rem;
`;
 
const RatingContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 1rem;
  font-size: 0.9rem;
  color: #666;
`;
 
const Stars = styled.span`
  color: #ffc107;
`;
 
const Price = styled.div`
  font-size: 1.8rem;
  font-weight: bold;
  color: #ff6b6b;
  margin: auto 0 1rem 0;
`;
 
const AddToCartButton = styled.button`
  background-color: #1a1a1a;
  color: white;
  border: none;
  padding: 0.9rem;
  border-radius: 8px;
  cursor: pointer;
  font-size: 1rem;
  font-weight: 600;
  transition: all 0.3s ease;
 
  &:hover {
    background-color: #333;
    transform: scale(1.02);
  }
 
  &:active {
    transform: scale(0.98);
  }
`;
 
interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
}
 
function ProductCard({ product, onAddToCart }: ProductCardProps) {
  const renderStars = (rating: number) => {
    const fullStars = Math.floor(rating);
    return '⭐'.repeat(fullStars);
  };
 
  return (
    <Card>
      <ImageContainer>
        <ProductImage src={product.image} alt={product.title} />
      </ImageContainer>
      
      <ProductInfo>
        <ProductCategory>{product.category}</ProductCategory>
        <ProductTitle>{product.title}</ProductTitle>
        
        <RatingContainer>
          <Stars>{renderStars(product.rating.rate)}</Stars>
          <span>{product.rating.rate}</span>
          <span>({product.rating.count})</span>
        </RatingContainer>
        
        <Price>R$ {product.price.toFixed(2)}</Price>
        
        <AddToCartButton onClick={() => onAddToCart(product)}>
          Adicionar ao Carrinho
        </AddToCartButton>
      </ProductInfo>
    </Card>
  );
}
 
export default ProductCard;