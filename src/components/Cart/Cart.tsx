import styled from 'styled-components';
import { Product } from '../../types';

// Fundo escuro
const Overlay = styled.div<{ $show: boolean }>`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.5);
  display: ${props => props.$show ? 'block' : 'none'};
  z-index: 999;
`;

// Container do carrinho
const CartBox = styled.div<{ $show: boolean }>`
  position: fixed;
  top: 0;
  right: ${props => props.$show ? '0' : '-100%'};
  bottom: 0;
  width: 100%;
  max-width: 450px;
  background-color: white;
  box-shadow: -2px 0 10px rgba(0, 0, 0, 0.2);
  z-index: 1000;
  display: flex;
  flex-direction: column;
  transition: right 0.3s;
`;

const Header = styled.div`
  padding: 1.5rem;
  background-color: #2c3e50;
  color: white;
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const Title = styled.h2`
  margin: 0;
  font-size: 1.5rem;
`;

const CloseBtn = styled.button`
  background: none;
  border: none;
  color: white;
  font-size: 1.8rem;
  cursor: pointer;
  
  &:hover {
    opacity: 0.8;
  }
`;

const Items = styled.div`
  flex: 1;
  overflow-y: auto;
  padding: 1.5rem;
`;

const Item = styled.div`
  display: flex;
  gap: 1rem;
  padding: 1rem;
  border-bottom: 1px solid #ecf0f1;
  margin-bottom: 1rem;
`;

const ItemImg = styled.img`
  width: 80px;
  height: 80px;
  object-fit: contain;
  background-color: #f8f9fa;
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
  color:rgb(0, 0, 0);
`;

const ItemPrice = styled.span`
  font-size: 1.1rem;
  font-weight: bold;
  color:rgb(0, 0, 0);
`;

const Controls = styled.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
`;

const QtyBtn = styled.button`
  background-color:rgb(0, 0, 0);
  color: white;
  border: none;
  width: 28px;
  height: 28px;
  border-radius: 4px;
  cursor: pointer;
  
  &:hover {
    background-color: #2980b9;
  }
`;

const Qty = styled.span`
  font-weight: 600;
  min-width: 30px;
  text-align: center;
`;

const RemoveBtn = styled.button`
  background-color: #e74c3c;
  color: white;
  border: none;
  padding: 0.4rem 0.8rem;
  border-radius: 4px;
  cursor: pointer;
  font-size: 0.85rem;
  margin-left: auto;
  
  &:hover {
    background-color: #c0392b;
  }
`;

const Footer = styled.div`
  padding: 1.5rem;
  border-top: 2px solid #ecf0f1;
  background-color: #f8f9fa;
`;

const Total = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
  font-size: 1.2rem;
  font-weight: bold;
`;
// Cor do valor total //
const TotalValue = styled.span`
  color:rgb(0, 0, 0);
  font-size: 1.8rem;
`;

const CheckoutBtn = styled.button`
  width: 100%;
  background-color:rgb(0, 0, 0);
  color: white;
  border: none;
  padding: 1rem;
  border-radius: 8px;
  cursor: pointer;
  font-size: 1.1rem;
  font-weight: 600;

  &:hover {
    background-color:rgb(0, 0, 0);
  }

  &:disabled {
    background-color: #95a5a6;
    cursor: not-allowed;
  }
`;

const Empty = styled.div`
  text-align: center;
  padding: 3rem 1rem;
  color: #7f8c8d;
  font-size: 1.1rem;
`;

interface CartProps {
  show: boolean;
  items: Product[];
  onClose: () => void;
  onRemove: (id: number) => void;
  onUpdateQty: (id: number, qty: number) => void;
}

function Cart({ show, items, onClose, onRemove, onUpdateQty }: CartProps) {
  // Calcula o total
  const total = items.reduce((sum, item) => {
    return sum + (item.price * (item.quantity || 1));
  }, 0);

  return (
    <>
      <Overlay $show={show} onClick={onClose} />
      <CartBox $show={show}>
        <Header>
          <Title>Meu Carrinho</Title>
          <CloseBtn onClick={onClose}>×</CloseBtn>
        </Header>

        <Items>
          {items.length === 0 ? (
            <Empty>
              Seu carrinho está vazio 🛒
              <br /><br />
              Adicione produtos!
            </Empty>
          ) : (
            items.map(item => (
              <Item key={item.id}>
                <ItemImg src={item.image} alt={item.title} />
                <ItemInfo>
                  <ItemTitle>{item.title}</ItemTitle>
                  <ItemPrice>R$ {item.price.toFixed(2)}</ItemPrice>
                  <Controls>
                    <QtyBtn onClick={() => onUpdateQty(item.id, (item.quantity || 1) - 1)}>
                      -
                    </QtyBtn>
                    <Qty>{item.quantity || 1}</Qty>
                    <QtyBtn onClick={() => onUpdateQty(item.id, (item.quantity || 1) + 1)}>
                      +
                    </QtyBtn>
                    <RemoveBtn onClick={() => onRemove(item.id)}>
                      Remover
                    </RemoveBtn>
                  </Controls>
                </ItemInfo>
              </Item>
            ))
          )}
        </Items>

        <Footer>
          <Total>
            <span>Total:</span>
            <TotalValue>R$ {total.toFixed(2)}</TotalValue>
          </Total>
          <CheckoutBtn 
            disabled={items.length === 0}
            onClick={() => alert('Checkout em desenvolvimento!')}
          >
            Finalizar Compra
          </CheckoutBtn>
        </Footer>
      </CartBox>
    </>
  );
}

export default Cart;