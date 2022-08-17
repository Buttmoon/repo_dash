import styled from '@emotion/styled';
import { EditIcon } from 'components/Icons/EditIcon';
import DailyReport from 'pages/OrderPage/DailyReport/DailyReport';
import React, { FC } from 'react';
import { usePersistentStore } from 'store';
import CustomerReport from './CustomerReport';

const CustomersPage: FC = () => {
  const { orderStore } = usePersistentStore();
  const [open, setOpen] = React.useState(false);

  let orders = orderStore.GetOrdersByUser(0);

  return (
    <Wrapper>
      <Title>Клиенты</Title>
      <Container>
        <TitleContainer>
          <TitleEl>Клиент</TitleEl>
          <TitleEl>Средний чек</TitleEl>
          <TitleEl>Дата первого заказа</TitleEl>
          <TitleEl>Дата последнего заказа</TitleEl>
          <TitleEl>Подробнее о заказах</TitleEl>
        </TitleContainer>
        <Content>
          <ContentEl role="rowgroup">
            <ContentElItem>C</ContentElItem>
            <ContentElItem>55555</ContentElItem>
            <ContentElItem>1.01.00</ContentElItem>
            <ContentElItem>1.01.01</ContentElItem>
            <ContentElItem style={{ cursor: 'pointer' }}>
              <EditIcon onClick={() => setOpen(true)} />{' '}
            </ContentElItem>
          </ContentEl>
        </Content>
      </Container>
      {open && <CustomerReport setOpen={setOpen} orders={orders} />}
    </Wrapper>
  );
};

export default CustomersPage;

const Wrapper = styled.div`
  width: 98%;
  height: 90%;
  background-color: white;
  margin: 60px auto 0px;
  border-radius: 37px;
`;

const Title = styled.div`
  font-size: 25px;
  font-weight: bold;
  width: fit-content;
  margin: 0px auto;
  top: 10px;
  position: relative;
`;

const Container = styled.div`
  width: 100%;
  height: calc(100% - 20px);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-start;
  position: relative;
  margin-top: 15px;
`;

const TitleContainer = styled.div`
  width: 95%;
  height: fit-content;
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  margin: 10px 0px;
`;

const TitleEl = styled.div`
  font-size: 20px;
  width: 150px;
  text-align: center;
  font-weight: bold;
`;

const Content = styled.div`
  width: 100%;
  height: calc(100% - 20px);
  margin-top: 10px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-start;
`;

const ContentEl = styled.div`
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  margin: 10px 0px;
  width: 95%;
  height: fit-content;
`;

const ContentElItem = styled.div`
  font-size: 18px;
  width: 150px;
  text-align: center;
`;
