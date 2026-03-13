import styled from 'styled-components';
import type { Product } from '../../types';

const CartOverlay = styled.div<{ $isOpen: boolean }>`
  position: fixed;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  background-color: rgba(0, 0, 0, 0.5);
  z-index: 999;
  opacity: ${props => props.$isOpen ? '1' : '0'};
  visibility: ${props => props.$isOpen ? 'visible' : 'hidden'};
  transition: all 0.3s ease;
`;
 
const CartContainer = styled.div<{ $isOpen: boolean }>`
  position: fixed;
  top: 0;
  right: ${props => props.$isOpen ? '0' : '-100%'};
  bottom: 0;
  width: 100%;
  max-width: 450px;
  background-color: white;
  box-shadow: -4px 0 24px rgba(0, 0, 0, 0.2);
  z-index: 1000;
  display: flex;
  flex-direction: column;
  transition: right 0.3s ease;
`;
 
const CartHeader = styled.div`
  padding: 1.5rem;
  border-bottom: 2px solid #f0f0f0;
  display: flex;
  justify-content: space-between;
  align-items: center;
  background-color: #1a1a1a;
  color: white;
`;
 
const CartTitle = styled.h2`
  margin: 0;
  font-size: 1.5rem;
`;
 
const CloseButton = styled.button`
  background: none;
  border: none;
  font-size: 1.8rem;
  cursor: pointer;
  color: white;
  padding: 0.5rem;
  line-height: 1;
  transition: transform 0.2s ease;
 
  &:hover {
    transform: scale(1.1);
  }
`;
 
const CartItems = styled.div`
  flex: 1;
  overflow-y: auto;
  padding: 1.5rem;
`;
 
const CartItem = styled.div`
  display: flex;
  gap: 1rem;
  padding: 1rem;
  border-bottom: 1px solid #f0f0f0;
  margin-bottom: 1rem;
 
  &:last-child {
    border-bottom: none;
  }
`;
 
const ItemImage = styled.img`
  width: 80px;
  height: 80px;
  object-fit: contain;
  background-color: #f8f8f8;
  border-radius: 8px;
  padding: 0.5rem;
`;
 
const ItemInfo = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`;
 
const ItemTitle = styled.h4`
  margin: 0;
  font-size: 0.95rem;
  color: #333;
  line-height: 1.3;
`;
 
const ItemPrice = styled.span`
  font-size: 1.1rem;
  font-weight: bold;
  color: #ff6b6b;
`;
 
const QuantityControls = styled.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin-top: auto;
`;
 
const QuantityButton = styled.button`
  background-color: #f0f0f0;
  border: none;
  width: 28px;
  height: 28px;
  border-radius: 50%;
  cursor: pointer;
  font-size: 1rem;
  font-weight: bold;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease;
 
  &:hover {
    background-color: #e0e0e0;
  }
 
  &:active {
    transform: scale(0.95);
  }
`;
 
const Quantity = styled.span`
  font-weight: 600;
  min-width: 30px;
  text-align: center;
`;
 
const RemoveButton = styled.button`
  background-color: #ff6b6b;
  color: white;
  border: none;
  padding: 0.4rem 0.8rem;
  border-radius: 6px;
  cursor: pointer;
  font-size: 0.85rem;
  margin-left: auto;
  transition: all 0.2s ease;
 
  &:hover {
    background-color: #ff5252;
  }
`;
 
const CartFooter = styled.div`
  padding: 1.5rem;
  border-top: 2px solid #f0f0f0;
  background-color: #f8f8f8;
`;
 
const TotalContainer = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
  font-size: 1.3rem;
  font-weight: bold;
`;
 
const TotalLabel = styled.span`
  color: #333;
`;
 
const TotalValue = styled.span`
  color: #ff6b6b;
  font-size: 1.8rem;
`;
 
const CheckoutButton = styled.button`
  width: 100%;
  background-color: #1a1a1a;
  color: white;
  border: none;
  padding: 1rem;
  border-radius: 8px;
  cursor: pointer;
  font-size: 1.1rem;
  font-weight: 600;
  transition: all 0.3s ease;
 
  &:hover {
    background-color: #333;
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
  }
 
  &:disabled {
    background-color: #ccc;
    cursor: not-allowed;
    transform: none;
  }
`;
 
const EmptyCart = styled.div`
  text-align: center;
  padding: 3rem 1rem;
  color: #999;
  font-size: 1.1rem;
`;
 
interface CartProps {
  isOpen: boolean;
  items: Product[];
  onClose: () => void;
  onRemoveItem: (productId: number) => void;
  onUpdateQuantity: (productId: number, quantity: number) => void;
}
 
function Cart({ isOpen, items, onClose, onRemoveItem, onUpdateQuantity }: CartProps) {
  const getTotal = () => {
    return items.reduce((total, item) => {
      return total + (item.price * (item.quantity || 1));
    }, 0);
  };
 
  const handleCheckout = () => {
    if (items.length === 0) return;
    alert('Funcionalidade de checkout será implementada em breve!');
  };
 
  return (
    <>
      <CartOverlay $isOpen={isOpen} onClick={onClose} />
      <CartContainer $isOpen={isOpen}>
        <CartHeader>
          <CartTitle>Meu Carrinho</CartTitle>
          <CloseButton onClick={onClose}>×</CloseButton>
        </CartHeader>
 
        <CartItems>
          {items.length === 0 ? (
            <EmptyCart>
              Seu carrinho está vazio 🛒
              <br />
              <br />
              Adicione alguns produtos!
            </EmptyCart>
          ) : (
            items.map(item => (
              <CartItem key={item.id}>
                <ItemImage src={item.image} alt={item.title} />
                <ItemInfo>
                  <ItemTitle>{item.title}</ItemTitle>
                  <ItemPrice>R$ {item.price.toFixed(2)}</ItemPrice>
                  <QuantityControls>
                    <QuantityButton
                      onClick={() => onUpdateQuantity(item.id, (item.quantity || 1) - 1)}
                    >
                      -
                    </QuantityButton>
                    <Quantity>{item.quantity || 1}</Quantity>
                    <QuantityButton
                      onClick={() => onUpdateQuantity(item.id, (item.quantity || 1) + 1)}
                    >
                      +
                    </QuantityButton>
                    <RemoveButton onClick={() => onRemoveItem(item.id)}>
                      Remover
                    </RemoveButton>
                  </QuantityControls>
                </ItemInfo>
              </CartItem>
            ))
          )}
        </CartItems>
 
        <CartFooter>
          <TotalContainer>
            <TotalLabel>Total:</TotalLabel>
            <TotalValue>R$ {getTotal().toFixed(2)}</TotalValue>
          </TotalContainer>
          <CheckoutButton
            onClick={handleCheckout}
            disabled={items.length === 0}
          >
            Finalizar Compra
          </CheckoutButton>
        </CartFooter>
      </CartContainer>
    </>
  );
}
 
export default Cart;