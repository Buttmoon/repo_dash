import styled from '@emotion/styled';
import { Delete } from '@mui/icons-material';
import { observer } from 'mobx-react-lite';
import { getSnapshot } from 'mobx-state-tree';
import React, { FC, useState } from 'react';
import { CatalogService } from 'services/catalogs.service';
import { usePersistentStore } from 'store';

const StopListPage: FC = () => {
  const { catalogsStore, StopListStore, machine } = usePersistentStore();

  const [stopedItems, setStopedItems] = useState(StopListStore.getStopList());
  const catalogsservice = new CatalogService(machine.ssid);

  const SendUpdateStatus = (prod_id, store_id, status) => {
    let answer;
    try {
      answer = catalogsservice.ProductStatusCahnge(prod_id, store_id, status);
      console.log('answer : ' + answer);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <Wrapper>
      <Title>Стоп лист</Title>
      <Container>
        <TitleContainer>
          <TitleEl>Позиция</TitleEl>
          <TitleEl>Дата добавления</TitleEl>
          <TitleEl></TitleEl>
        </TitleContainer>
        <Content>
          {stopedItems?.map((e, i) => (
            <ContentEl key={i}>
              <ContentElItem>{e.name}</ContentElItem>
              <ContentElItem>{e.lastStop}</ContentElItem>
              <DeleteBtn
                onClick={() => {
                  let a = catalogsStore.SetProductStatus(
                    e.catalogId,
                    e.id,
                    e.storeId,
                    catalogsStore.GetStatus(e.catalogId, e.id, e.storeId)
                  );
                  SendUpdateStatus(a.prod_id, a.store, a.status);
                  StopListStore.removeItemFromStopList(e.id);
                }}
              >
                Удалить
              </DeleteBtn>
            </ContentEl>
          ))}
        </Content>
      </Container>
    </Wrapper>
  );
};

export default observer(StopListPage);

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
  background-color: #c4c3c35c;
  padding: 10px;
  border-radius: 37px 37px 0px 0px;
`;

const TitleEl = styled.div`
  font-size: 20px;
  width: 250px;
  text-align: center;
  font-weight: bold;
`;

const Content = styled.div`
  width: 95%;
  height: calc(100% - 20px);
  margin-top: 10px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-start;
  /* border-left: 1px solid #c4c3c35c;
  border-right: 1px solid #c4c3c35c; */
`;

const ContentEl = styled.div`
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  margin: 10px 0px;
  width: 100%;
  height: fit-content;
`;

const ContentElItem = styled.div`
  font-size: 18px;
  width: 250px;
  text-align: center;
`;

const DeleteBtn = styled.button`
  width: 100px;
  height: 25px;
  margin-right: 100px;
  text-align: center;
  background-color: #f87272;
  color: white;
  border-radius: 25px;
  border: 1px solid black;
  cursor: pointer;
`;
