import styled from "@emotion/styled";
import { observer } from "mobx-react-lite";
import { usePersistentStore } from "store";
import "./OrderPage.css";

const OrderPage = observer(({ match, location, history, ...props }: any)=>{
    const stores = usePersistentStore();
    console.log('orderpage')
    return(
        <OrderPageContainerMt50>
            <OrderPageHeader>
                <HeaderName>
                    <Span>Заказы</Span>
                </HeaderName>
                <HeaderSearchBar>
                    // search bar value
                </HeaderSearchBar>
                <HeaderExportBtn>
                    // export button csvData
                </HeaderExportBtn>
            </OrderPageHeader>
            <OrderPageBody>
                <BodyTable>
                    <BodyTabSelctor>
                        <div>Все заказы</div>
                        <div>Отмененные</div>
                        <div>Доставленные</div>
                        <div>В доставке</div>
                    </BodyTabSelctor>
                    <Table>
                        <Tbody>
                        <TableHead>
                            <td>Ид. Заказа</td>
                            <td>Ид. Клиента</td>
                            <td>Дата</td>
                            <td>Коментарий</td>
                            <td>Тип Заказа</td>
                            <td>Сумма Покупки</td>
                            <td></td>
                            <td>Статус</td>
                        </TableHead>
                        {
                            //maporders
                        }
                        </Tbody>
                        
                    </Table>
                </BodyTable>
                <OrderPagePaginatin>
                    // order page pagination
                </OrderPagePaginatin>
            </OrderPageBody>
            // order card modal
        </OrderPageContainerMt50>
    )
})

const OrderPageContainerMt50 = styled.div`
    width:98%;
    margin:0px auto;
`;

const OrderPageHeader = styled.div`
    margin-top:50px;
    background:#f4f4f4;
    border-radius: 37px 37px 0px 0px;
    padding: 10px;
    display:flex;
    justify-content:space-around;
    align-items: center;
`;
const HeaderName = styled.div``;
const Span = styled.span`
    font-size: 36px;
    font-weight: bold;
`;

const HeaderSearchBar = styled.div``;
const HeaderExportBtn = styled.div``;
const OrderPageBody = styled.div`
    background-color: #f4f4f4;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    width: 100%;
    min-height: 637px;
    margin: 15px auto 0px auto;
    border-radius: 0px 0px 37px 37px;
`;
const BodyTable = styled.div``;
const BodyTabSelctor = styled.div`
    display: flex;
    align-items: center;
    border-bottom:1px solid grey;
    user-select: none;
`;
//add tab in css and tab selected
const Table = styled.table`
    border-spacing: 0px;
    width: 100%;
    user-select: none;
`;

//add td in css

const Tbody = styled.tbody``;
const TableHead = styled.tr`
    background-color: white;
    font-size: 14px;
    font-weight: bold;
`;
const OrderPagePaginatin = styled.div``;

export default OrderPage;