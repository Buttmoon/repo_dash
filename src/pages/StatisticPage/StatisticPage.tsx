import styled from '@emotion/styled';
import { ExportPeriod } from 'components/ExportButton/ExportPeriod';
import { observer } from 'mobx-react-lite';
import { getSnapshot } from 'mobx-state-tree';
import React, { FC, useEffect, useState } from 'react';
import { usePersistentStore } from 'store';

const StatisticPage: FC = () => {
  const { orderStore } = usePersistentStore();

  const [minDate, setMinDate] = useState('');
  const [maxDate, setMaxDate] = useState('');
  console.log(getSnapshot(orderStore.list));

  const [currentData, setCurrentData] = useState([]);

  useEffect(() => {
    let orders = orderStore.getList();
    setCurrentData(
      orders.filter((e) => {
        return (
          e.data.created_at > new Date(minDate) &&
          e.data.created_at < new Date(maxDate)
        );
      })
    );
  }, [minDate, maxDate]);

  useEffect(() => {
    console.log(currentData)
  }, [currentData])

  return (
    <Wrapper>
      <Title>Статистика</Title>
      <Container>
        <Line>
          <div>
            <Text>Начало периода</Text>
            <DateInput
              placeholder="Начало периода"
              type="date"
              value={minDate}
              onChange={(e) => setMinDate(e.target.value)}
            ></DateInput>
          </div>
          <div>
            <Text>Конец периода</Text>
            <DateInput
              placeholder="Конец периода"
              type="date"
              value={maxDate}
              onChange={(e) => setMaxDate(e.target.value)}
            ></DateInput>
          </div>
          <ExportPeriod csvData={currentData} />
        </Line>
      </Container>
    </Wrapper>
  );
};

export default observer(StatisticPage);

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

const Line = styled.div`
  width: 100%;
  margin: 10px 0px;
  height: fit-content;
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-around;
`;

const DateInput = styled.input`
  width: 200px;
  height: 20px;
  margin: 5px 0px;
`;

const Text = styled.div`
  font-size: 20px;
  margin: 5px 0px;
`;
