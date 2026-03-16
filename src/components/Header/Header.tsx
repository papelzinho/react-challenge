import styled from 'styled-components';

// Componente do cabeçalho
const HeaderContainer = styled.header`
  background-color:rgb(10, 10, 10);
  color: white;
  padding: 1.5rem 2rem;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  position: sticky;
  top: 0;
  z-index: 100;
`;

const HeaderContent = styled.div`
  max-width: 1400px;
  margin: 0 auto;
  display: flex;
  justify-content: space-between;
  align-items: center;
`;
// Logo Loja do Edu //
const Logo = styled.h1`
  font-size: 1.8rem;
  font-weight: bold;
  margin: 0;
  
  span {
    color:rgb(118, 118, 118);
  }
`;

const CartButton = styled.button`
  background-color:rgb(64, 62, 67);
  color: white;
  border: none;
  padding: 0.75rem 1.5rem;
  border-radius: 8px;
  cursor: pointer;
  font-size: 1rem;
  font-weight: 600;
  display: flex;
  align-items: center;
  gap: 0.5rem;

  &:hover {
    background-color:rgb(183, 170, 170);
  }
`;

const Badge = styled.span`
  background-color: #e74c3c;
  color: white;
  border-radius: 50%;
  padding: 0.2rem 0.5rem;
  font-size: 0.8rem;
  min-width: 20px;
  text-align: center;
`;

interface HeaderProps {
  cartCount: number;
  onCartClick: () => void;
}

function Header({ cartCount, onCartClick }: HeaderProps) {
  return (
    <HeaderContainer>
      <HeaderContent>
        <Logo>
          Loja do<span> Edu</span>
        </Logo>
        <CartButton onClick={onCartClick}>
          🛒  Meu Carrinho
          {cartCount > 0 && <Badge>{cartCount}</Badge>}
        </CartButton>
      </HeaderContent>
    </HeaderContainer>
  );
}

export default Header;