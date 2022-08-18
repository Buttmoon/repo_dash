import React, { FC, useEffect, useState } from 'react';
import styled from '@emotion/styled';
import { usePersistentStore } from 'store';
import { observer } from 'mobx-react-lite';
import { ExportButton } from 'components/ExportButton/ExportButton';
import { AnyCnameRecord } from 'dns';

const DailyReport = ({ setOpen, orders, ...props }: any) => {
  const { InplaceStore } = usePersistentStore();

  const today = new Date();

  //   console.log(`${today.getDate()}.${today.getMonth()}.${today.getFullYear()}`);

  const [dailyOrders, setDailyOrders] = useState(
    orders.filter((order: any) => {
      return (
        order.data.created_at.getDate() +
          '.' +
          order.data.created_at.getMonth() +
          '.' +
          order.data.created_at.getFullYear() ==
        `${today.getDate()}.${today.getMonth()}.${today.getFullYear()}`
      );
    })
  );

  //   console.log('');
  //   console.log('');
  //   console.log('');
  //   console.log('orders', dailyOrders);
  //   console.log('');
  //   console.log('');
  //   console.log('');

  const totalPrice = dailyOrders.reduce(
    (partialSumm: Number, a: any) => partialSumm + a.totalPrice,
    0
  );

  return (
    <Wrapper onClick={() => setOpen(false)}>
      <Container onClick={(e) => e.stopPropagation()}>
        <CloseBtn onClick={() => setOpen(false)}>Закрыть</CloseBtn>
        <ExportButton csvData={dailyOrders} />
        <Header>
          Отчет за{' '}
          {`${today.getDate()}.${today.getMonth() + 1}.${today.getFullYear()}`}
        </Header>
        <ReportContent>
          <ReportHeader>
            <ReportHeaderItem>ID заказа</ReportHeaderItem>
            <ReportHeaderItem>Клиент</ReportHeaderItem>
            <ReportHeaderItem>Сумма заказа</ReportHeaderItem>
            <ReportHeaderItem>Позиции</ReportHeaderItem>
          </ReportHeader>
          {dailyOrders?.map((e: any) => (
            <ReportItem>
              <ReportHeaderItem>{e.data.id}</ReportHeaderItem>
              <ReportHeaderItem>{e.user.username}</ReportHeaderItem>
              <ReportHeaderItem>{e.totalPrice + ' ₽'}</ReportHeaderItem>
              <OrderItemsContainer>
                {e.data.items.map((prod: any) => (
                  <>
                    <OrderItems>{prod.quantity} {prod.title}</OrderItems>
                    {prod.toppings.map((topping: any) => (
                      <OrderItems>{topping}</OrderItems>
                    ))}
                  </>
                ))}
              </OrderItemsContainer>
            </ReportItem>
          ))}
          <Summ><b>Итого:</b> {totalPrice} ₽</Summ>
        </ReportContent>
      </Container>
    </Wrapper>
  );
};

export default observer(DailyReport);

const Wrapper = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background-color: rgba(1, 1, 1, 0.3);
  display: flex;
`;

const Container = styled.div`
  position: relative;
  width: 50%;
  height: 500px;
  border-radius: 20px;
  align-self: center;
  margin: 0px auto;
  background-color: white;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
`;

const CloseBtn = styled.button`
  width: 100px;
  height: 25px;
  text-align: center;
  background-color: red;
  color: white;
  border-radius: 25px;
  position: absolute;
  right: 16px;
  top: 16px;
  border: 1px solid black;
  cursor: pointer;
`;

const Header = styled.div`
  font-size: 24px;
  margin-top: 16px;
`;

const ReportContent = styled.div`
  overflow: scroll;
  height: calc(100% - 30px);
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-start;
`;

const ReportHeader = styled.div`
  width: 95%;
  height: fit-content;
  margin: 15px 0px;
  display: flex;
  flex-direction: row;
  align-items: flex-start;
  font-size: 18px;
  justify-content: space-between;
`;

const ReportHeaderItem = styled.div`
  width: fit-content;
  height: fit-content;
`;

const ReportItem = styled.div`
  height: fit-content;
  width: 95%;
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  margin: 10px 0px;
  font-size: 16px;
  border-bottom: 1px solid grey;
`;

const OrderItems = styled.div`
  width: 150px;
  height: fit-content;
  text-align: right;
  margin: 5px 0px;
`;

const OrderItemsContainer = styled.div`
  width: 150px;
  height: fit-content;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: space-between;
`;

const Summ = styled.div`
    font-size: 20px;
    margin: 15px 0px;
`
