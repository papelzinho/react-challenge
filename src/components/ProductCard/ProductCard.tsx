import styled from 'styled-components';
import { Product } from '../../types';

// Card do produto
const Card = styled.div`
  background: white;
  border-radius: 12px;
  padding: 1.5rem;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  display: flex;
  flex-direction: column;
  height: 100%;

  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 4px 15px rgba(0, 0, 0, 0.15);
    transition: all 0.3s;
  }
`;
//Fundo dos produtos //
const ImageBox = styled.div`
  width: 100%;
  height: 250px;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color:rgb(255, 255, 255);
  border-radius: 8px;
  margin-bottom: 1rem;
`;

const Image = styled.img`
  max-width: 90%;
  max-height: 90%;
  object-fit: contain;
`;

const Category = styled.span`
  color:rgb(9, 9, 9);
  font-size: 0.85rem;
  text-transform: uppercase;
  margin-bottom: 0.5rem;
`;

const Title = styled.h3`
  font-size: 1rem;
  color:rgb(0, 0, 0);
  margin: 0 0 0.5rem 0;
  line-height: 1.4;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
`;

const Rating = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 1rem;
  color:rgb(0, 0, 0);
  font-size: 0.9rem;
`;
//Cor preço //
const Price = styled.div`
  font-size: 1.8rem;
  font-weight: bold;
  color:rgb(0, 0, 0);
  margin: auto 0 1rem 0;
`;
// Cor dos botões //
const Button = styled.button`
  background-color:rgb(59, 59, 59);
  color: white;
  border: none;
  padding: 0.9rem;
  border-radius: 8px;
  cursor: pointer;
  font-size: 1rem;
  font-weight: 600;

  &:hover {
    background-color:rgb(0, 0, 0);
  }
`;

interface ProductCardProps {    
  product: Product;
  onAdd: (product: Product) => void;
}

function ProductCard({ product, onAdd }: ProductCardProps) {
  // Mostra as estrelas baseado na avaliação
  const stars = '⭐'.repeat(Math.floor(product.rating.rate));

  return (
    <Card>
      <ImageBox>
        <Image src={product.image} alt={product.title} />
      </ImageBox>
      
      <Category>{product.category}</Category>
      <Title>{product.title}</Title>
      
      <Rating>
        <span>{stars}</span>
        <span>{product.rating.rate}</span>
        <span>({product.rating.count})</span>
      </Rating>
      
      <Price>R$ {product.price.toFixed(2)}</Price>
      
      <Button onClick={() => onAdd(product)}>
        Adicionar ao Carrinho
      </Button>
    </Card>
  );
}

export default ProductCard;