import styled from '@emotion/styled';
import { EditIcon } from 'components/Icons/EditIcon';
import { observer } from 'mobx-react-lite';
import { getSnapshot } from 'mobx-state-tree';
import DailyReport from 'pages/OrderPage/DailyReport/DailyReport';
import React, { FC } from 'react';
import { usePersistentStore } from 'store';
import CustomerReport from './CustomerReport';

const CustomersPage: FC = () => {
  const { orderStore, UsersStore } = usePersistentStore();
  const [open, setOpen] = React.useState(false);
  const [currentUserOrders, setCurrentUserOrdrers] = React.useState([]);
  const [middleCheck, setMiddleCheck] = React.useState(0);
  const [name, setName] = React.useState('');
  let users = UsersStore.getUserList();

  const today = new Date();
  const oldestDay = new Date(-8640000000000000);
  console.log(oldestDay);

  console.log(getSnapshot(UsersStore.users));

  const openModal = (data: any, check: number, name: string) => {
    setCurrentUserOrdrers(data);
    setOpen(true);
    setMiddleCheck(check);
    setName(name);
  };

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
          {users.map((e: any) => (
            <ContentEl key={e.id}>
              {console.log(e.lastOrder)}
              <ContentElItem>{e.username}</ContentElItem>
              <ContentElItem>{e.middleCheck.toFixed(2)} ₽</ContentElItem>
              <ContentElItem>
                {`${today.getDate()}.${today.getMonth()}.${today.getFullYear()}` ==
                `${e.firstOrder.getDate()}.${e.firstOrder.getMonth()}.${e.firstOrder.getFullYear()}`
                  ? '-'
                  : `${e.firstOrder.getDate()}.${
                      e.firstOrder.getMonth() + 1
                    }.${e.firstOrder.getFullYear()}`}
              </ContentElItem>
              <ContentElItem>
                {`${oldestDay.getFullYear()}` == `${e.lastOrder.getFullYear()}`
                  ? '-'
                  : `${e.lastOrder.getDate()}.${
                      e.lastOrder.getMonth() + 1
                    }.${e.lastOrder.getFullYear()}`}
              </ContentElItem>
              <ContentElItem style={{ cursor: 'pointer' }}>
                <EditIcon
                  onClick={() =>
                    openModal(e.Inplaces, e.middleCheck, e.username)
                  }
                />{' '}
              </ContentElItem>
            </ContentEl>
          ))}
        </Content>
      </Container>
      {open && (
        <CustomerReport
          setOpen={setOpen}
          orders={currentUserOrders}
          middleCheck={middleCheck}
          name={name}
        />
      )}
    </Wrapper>
  );
};

export default observer(CustomersPage);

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
