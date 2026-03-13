import styled from 'styled-components';
 
const HeaderContainer = styled.header`
  background-color: #1a1a1a;
  color: white;
  padding: 1.5rem 2rem;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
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
 
const Logo = styled.h1`
  font-size: 1.8rem;
  font-weight: bold;
  margin: 0;
  cursor: pointer;
  
  span {
    color: #ff6b6b;
  }
`;
 
const CartButton = styled.button`
  background-color: #ff6b6b;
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
  transition: all 0.3s ease;
  position: relative;
 
  &:hover {
    background-color: #ff5252;
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(255, 107, 107, 0.3);
  }
 
  &:active {
    transform: translateY(0);
  }
`;
 
const CartBadge = styled.span`
  background-color: #fff;
  color: #ff6b6b;
  border-radius: 50%;
  padding: 0.2rem 0.5rem;
  font-size: 0.8rem;
  font-weight: bold;
  min-width: 20px;
  text-align: center;
`;
 
interface HeaderProps {
  cartItemsCount: number;
  onCartClick: () => void;
}

export function Header({ cartItemsCount, onCartClick }: HeaderProps) {
  return (
    <HeaderContainer>
      <HeaderContent>
        <Logo>
          <span>Shop</span>Desafio
        </Logo>
        <CartButton onClick={onCartClick}>
          🛒 Carrinho
          {cartItemsCount > 0 && <CartBadge>{cartItemsCount}</CartBadge>}
        </CartButton>
      </HeaderContent>
    </HeaderContainer>
  );
}

export default Header;