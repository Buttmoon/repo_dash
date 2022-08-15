
import { ExportButton } from "components/ExportButton/ExportButton";
import { EditIcon } from "components/Icons/EditIcon";
import { SearchBar } from "components/SearchBar/SearchBar";
import React, { FC, useEffect, useState,Component } from "react";
import useSound from "use-sound";
import './OrderPage.css'
import { OrderTableRow } from "./OrderTableRow/OrderTableRow";
import { OrderPagePagination } from "./OrderPagePagination/OrderPagePagination";
import { Chevron } from "components/Icons/Chevron";
import { observer } from "mobx-react-lite";
import { OrderCardModal } from "./OrderCardModal/OrderCardModal";
import { usePersistentStore } from "store";
import { IOrder, IOrderData, IOrderDataItem } from "store/order-related-stores/orders";
import { InplaceService, OrderService } from "services/catalogs.service";
import { BaseService } from "services/base.service";
import DailyReports from "./DailyReports/DailyReports";
import styled from "@emotion/styled";
// import yameto from "../../assets/yameto.mp3";

// import "../../../assets/yameto.mp3"
type OrderType = 'все' | 'отменено' | 'в доставке' | 'доставлено' | 'С собой'

const OrderPage : FC = (  ) => {

    const store = usePersistentStore();
    const orderService = new OrderService( store.machine.ssid );
    const inplaceService = new InplaceService(store.machine.ssid);

    const [ searchValue , setSearchValue ] = useState<string>('');
    const [ showedOrders , setShowedOrders ] = useState<IOrder[]>([])
    const [ showedOrderType , setShowedOrderType ] =  useState<OrderType>('все');
    
    
    // Sorting behavior
    const [ sortOrderIdAsc , setSortOrderIdAsc ] = useState<boolean>(true);
    const [ sortUserIdAsc , setSortUserIdAsc ] = useState<boolean>(true);
    const [ sortDateAsc , setSortDateAsc ] = useState<boolean>(true);
    const [ sortTotalPriceAsc , setSortTotalPriceAsc ] = useState<boolean>(true);
    const [ sortStatusAsc , setSortStatusAsc ] = useState<boolean>(true);

    const [ showModal , setShowModal ] = useState<boolean>(false)
    const [ modalOrder , setModalOrder ] = useState<IOrder>(store.orderStore.list[0]);

    const [ page , setPage ] = useState<number>(1);
    const [ count , setCount ] = useState<number>(12);

    function Notification(){
        const player = new Audio("https://zvukogram.com/mp3/cats/1363/yamete_kudasai.mp3")
        console.log('try to sound')
        player.play().catch((e)=>console.log('error:',e))
        return 
    }

    console.log('showed ORders : ', showedOrders);
    
    const sortOrdersBy = ( sortProp : string , sortTypeState : boolean , setSortTypeState : React.Dispatch<React.SetStateAction<boolean>> ) => {
        if(  sortProp in  showedOrders[0] && showedOrders.length > 1)
        {
            setSortTypeState( sortTypeState );
            
            const mult = sortTypeState ? 1 : -1;

            if( sortProp === 'status' )
            {
                if( sortTypeState )
                {
                    setShowedOrders( showedOrders.concat().sort( ( a , b )  => a[sortProp].name.localeCompare( b[sortProp].name ) )  );
                }
                else
                {
                    setShowedOrders( showedOrders.concat().sort( ( a , b )  => b[sortProp].name.localeCompare( a[sortProp].name ) )  );
                }
            }
            else if( sortProp === 'date' )
            {
                setShowedOrders( showedOrders.concat().sort( ( a , b )  => mult  * ( a[sortProp].getTime() - b[sortProp].getTime() ))  );
            }
            else{
                setShowedOrders( showedOrders.concat().sort( ( a , b )  =>  mult *  ( a[sortProp] - b[sortProp] ) )  );
            }
         
            
        }
    }
    
    const switchOrders = ( orderType : OrderType = 'все' , searchQuery ?: string , pageNum ?: number ) => {
        
        setShowedOrderType( orderType );

        let filteredArray : IOrder[] = [];
        switch(orderType)
        {
            case 'все' : filteredArray = store.orderStore.list ; break
            case 'отменено' : filteredArray =  store.orderStore.getCancelled() ; break;
            case 'доставлено' : filteredArray =  store.orderStore.getDelivered()  ; break;
            case 'в доставке' : filteredArray =  store.orderStore.getInDelivery()  ; break;
            case 'С собой' : filteredArray = store.orderStore.getInplace() ; break;
        }

        console.log(filteredArray)
        if( searchQuery )
        {
            filteredArray = filteredArray.filter( order => order.id === +searchQuery || order.user.id === +searchQuery )
        }

        setShowedOrders( filteredArray.slice( ( pageNum - 1 )*count , pageNum * count ) )
        console.log('showedOrders',showedOrders);
        
        

    }    
    const getInplaceList = async () => {
        let location : any;
        const inplaceList = await inplaceService.list()
        console.log('yeap')
        inplaceList.map((e)=>{
                let totalPrice = 0;
                let push_items = [];
                let a = JSON.parse(JSON.parse(e.data))
                console.log(a);
                location = a.location
                if(Array.isArray(a.items)){
                    a.items.map((i)=>{
                        let options = [];
                        i.options.map((o)=>{
                            options.push(o.name)
                        })
                        push_items.push({
                            extra_id: i.product_id,
                            pickup_point: 0,
                            droppof_point: 0,
                            title: i.name,
                            toppings : options,
                            cost_value:i.price,
                            cost_currency: 'RUB',
                            quantity: i.count
                        })
                        console.log(i.price)
                        totalPrice += Number(i.price)*Number(i.count)
                    })
                }
                
                let ad = {
                    id:Number(a.orderid.split('0').join('1')),
                    claim_id:e.uuid,
                    data:{
                        id:a.orderid,
                        corp_client_id:'---',
                        items:push_items,
                        current_point_id:0,
                        status:e.status,
                        error_messages:[],
                        created_at:new Date(JSON.parse(JSON.parse(e.data)).date)
                    },
                    totalPrice:totalPrice,
                    comment:'---',
                    type: 'Самовывоз',
                    user:{
                        id:0,
                        username:a.user_name,
                        phone:a.user_phone
                    },
                    pickup_code:a.orderid
                }
                if(location == store.KastilStore.GetKostil())
                    store.orderStore.setList(ad)

        })

        for(const inplace_order of inplaceList){
            let json_data = inplace_order.data;
            
                inplace_order.data = JSON.parse(JSON.parse(inplace_order.data))
                if(inplace_order.data.location == store.KastilStore.GetKostil())
                    store.InplaceStore.setList(inplace_order,json_data)
            
        }
        const acceptedInplaceOrders = store.InplaceStore.ListOfCurrentStatus('accepted');
        const update = async (uuid,data,status) =>{
            let _answer = await inplaceService.update(uuid,data,status)
            console.log('updated: ', _answer)
        }


        for(const order of acceptedInplaceOrders ){
            let quantity = 0;
            let items = [];
            for(const product of order.data.items){
                quantity += product.count;
                let toppings = [];
                if(Array.isArray(product.options))
                    for(const options of product.options){
                        toppings.push({
                            name:options.name,
                            count:1,
                        })
                    }
                else
                    toppings.push({
                        name:'Без Топпингов',
                        count:1
                    })
                items.push({
                    count: product.count,
                    orderNumber: order.data.orderid ,
                    productName: product.name,
                    toppingList: toppings ? toppings : null
                })

            }
            let print_it:boolean;
            for(const print of items){
                Notification();

                for(let i = 0;i<print.count;i++){
                    print_it=true;
                    try{
                        console.log(print)
                        const a = await fetch( "http://localhost:9955/print" , {
                            method : "POST",
                            mode : "no-cors",
                            body : JSON.stringify({
                                orderNumber: print.orderNumber,
                                numberOfItemsInOrder: quantity,
                                productName: print.productName,
                                toppingList: print.toppingList
                            })
                        } )
                        
                    }catch(ex){
                        console.log("Print Error--------------",ex)
                    }
                }
            }
            console.log('update status',order)
            if(print_it){
                store.orderStore.UpdateStatusInplace(order.uuid,'Самовывоз','printed')
                store.InplaceStore.UpdateProductStatus(order.uuid,'printed')
                update(order.uuid,order.data2,'printed')

            }
        }
    }
    const getOrderList = async () => {
        const orderList : any = await orderService.list()
        const orderAll : any = await orderService.all()
 // data.route_points[0].address.description
       console.log( `GetOrderList post-orderList ${new Date()} ` , orderList )
       const newOrderList = [];
       let Total_price = 0;

        for( const order of orderList )
        {
            let items = []
            order.data = JSON.parse( order.data );
            if(Array.isArray(order.data.route_points) &&  order.data.route_points[0].address.description.includes(store.KastilStore.name)){
                
                if ( order?.data.hasOwnProperty("items") &&  Array.isArray( order.data.items ) && order.data.eta  ){
                    items = order.data.items.map( ( it : IOrderDataItem )  => ({
                                extra_id: it.extra_id,
                                pickup_point: it.pickup_point,
                                droppof_point: it.droppof_point,
                                title: it.title.split("+")[0].trim() + ' ' + 'DEL',
                                toppings : it.title.split("+").slice(1),
                                cost_value: it.cost_value,
                                cost_currency: it.cost_currency,
                                quantity: it.quantity
                    }) )
                }
                items.map((e)=>{
                    Total_price += Number(e.cost_value)*Number(e.quantity)
                })
            let data  = {}
            if ( order.data.hasOwnProperty("id")  && order.data.hasOwnProperty('items'))
            {
                data = {
                    id : order.data.id,
                    corp_client_id : order.data.corp_client_id,
                    items : items,
                    current_point_id : order.data.current_point_id,
                    status : order.data.status,
                    error_messages : order.data.error_messages,
                    created_at : new Date(order.data.created_ts),
                } 
            }
            if(data && data.hasOwnProperty('status'))
            newOrderList.push({
                id :  order.id ,
                claim_id : order.claimid,
                data,
                totalPrice : items.length ? items.reduce( ( acc , it ) => +it.cost_value*it.quantity + acc , 0 ) : 0,
                comment : "",
                type : "Доставка",
                // user : {
                //     id : order.user.id,
                //     phone : order.user.phone,
                //     username : order.user.username
                // },
                user : {
                    id : Math.round( Math.random() * 100 ),
                    phone : "123123123",
                    username : "12e123123"
                },
                pickup_code : order?.data.hasOwnProperty("route_points") ? order.data.route_points[0].pickup_code : "",
            })
        }
        }
        
        const diffList : IOrder[]  = store.orderStore.setList(newOrderList);
        console.log("DiffList" , diffList)
        console.log("DiffList" , newOrderList)
        const printedLabelsIds : number[] = JSON.parse(localStorage.getItem("printedLabelsIds"));

        switchOrders("все" , null , 1)
        
        if(diffList && diffList.length > 0)
        for( const d_order of  diffList )
        {
                if( !( d_order.id in printedLabelsIds ))
                for( const orderItem of d_order.data.items )
                {
                    for(let  quantity=0; quantity<orderItem.quantity;quantity++){
                    
                        try{
                            Notification();
                            const a = await fetch( "http://localhost:9955/print" , {
                                method : "POST",
                                mode : "no-cors",
                                body : JSON.stringify({
                                    orderNumber: d_order.pickup_code ,
                                    numberOfItemsInOrder: d_order.data.items.length,
                                    productName: orderItem.title,
                                    toppingList: Array.isArray(orderItem.toppings) ?  orderItem.toppings.map( oi => ({ name : oi , count : 1 }) ) : null
                                })
                            } )
                        }catch(ex){
                            console.log("Print Error--------------",ex)
                        }
                    }
                }
        }
    }

    useEffect( () => switchOrders('все' , null , 1) , [] );
    useEffect( () => {
        console.log('tik tik');
        // setInterval(  getOrderList , 150 * 1000  )
        setInterval(  getInplaceList , 30 * 1000  )
    } )
    const [openDailyReport, setOpenDailyReport] = useState(false);



    return (

        <div className="order-page--container mt-50">

            

            <div className="order-page--header">
                <div className="header--name">
                    <span> Заказы </span>
                </div>
                <div className="header--searchbar">
                    <SearchBar value = { searchValue } onChange = {  (value) => { setSearchValue(value) ; switchOrders( showedOrderType , value , 1 ) }  } placeholder = "ID заказа , ID клиента" />
                </div>
                <div className="header--export-btn">
                <ReportButton onClick={() => setOpenDailyReport(true)}>
                    Отчет за день
                </ReportButton>
                {/* <ExportButton csvData = { [] } /> */}
                </div>
                <div className="header--export-btn">
                    {/* <ExportButton csvData = { [] } /> */}
                </div>
            </div>

            <div className="order-page--body">

                <div className="body--table">

                    <div className="body--tab-selector">
                        <div className={ showedOrderType === 'все' ?  "tab selected" : "tab" } onClick = { () => switchOrders('все' , searchValue , 1) } > Все Заказы </div>
                        <div className={ showedOrderType === 'отменено' ?  "tab selected" : "tab" } onClick = { () => switchOrders('отменено' , searchValue, 1) } > Отмененные </div>
                        <div className={ showedOrderType === 'доставлено' ?  "tab selected" : "tab" } onClick = { () => switchOrders('доставлено' , searchValue, 1) } > Доставленные </div>
                        <div className={ showedOrderType === 'в доставке' ?  "tab selected" : "tab" } onClick = { () => switchOrders('в доставке' , searchValue, 1) } > В Доставке </div>
                        <div className={ showedOrderType === 'С собой' ?  "tab selected" : "tab" } onClick = { () => switchOrders('С собой' , searchValue, 1) } > С собой </div>
                    </div>

                    <table>
                        <thead>
                            <tr className="table--head" >
                                <td onClick = { () => sortOrdersBy('id' , !sortOrderIdAsc , setSortOrderIdAsc ) } > Ид. Заказа <Chevron className = { sortOrderIdAsc ? 'rotate-0' : 'rotate-180' } /> </td>
                                <td onClick = { () => sortOrdersBy('userId' , !sortUserIdAsc , setSortUserIdAsc ) }  > Ид. Клиента <Chevron className = { sortUserIdAsc ? 'rotate-0' : 'rotate-180' } /></td>
                                <td onClick = { () => sortOrdersBy('createdAt' , !sortDateAsc , setSortDateAsc ) } > Дата  <Chevron className = { sortDateAsc ? 'rotate-0' : 'rotate-180' } /></td>
                                <td> Код Курьера </td>
                                <td> Тип Заказа </td>
                                <td onClick = { () => sortOrdersBy('totalPrice' , !sortTotalPriceAsc , setSortTotalPriceAsc ) } > Сумма покупки <Chevron className = { sortTotalPriceAsc ? 'rotate-0' : 'rotate-180' } /></td>
                                <td></td>
                                <td onClick = { () => sortOrdersBy('status' , !sortStatusAsc , setSortStatusAsc ) }> Статус <Chevron className = { sortStatusAsc ? 'rotate-0' : 'rotate-180' } /> </td>
                            </tr>
                        </thead>
                        <tbody>
                            {
                                showedOrders.map( order => <OrderTableRow 
                                                                key = { order.id } 
                                                                order={order} 
                                                                showModalWindow = {() => setShowModal(true)} 
                                                                setOrder={setModalOrder} 
                                                            />)
                            }
                        </tbody>

                    </table>

                </div>
                

                
                <div className="order-page--pagination">
                    <OrderPagePagination 
                                        startPage={page}
                                        count = { Math.ceil(store.orderStore.list.length / count)  } 
                                        onPageChanged = { (pageNum) => { setPage(pageNum) ; switchOrders(showedOrderType , searchValue , pageNum ) } } />
                </div>


            </div>

            {
                modalOrder ? <OrderCardModal active={showModal} setActive={setShowModal} order={modalOrder} /> : <></>
            }

            {openDailyReport ? (
                    <DailyReports setOpen={setOpenDailyReport} orders={showedOrders} />
                ) : (
                    <></>
                )}
    </div>
  );
};

export default observer( OrderPage );


const ReportButton = styled.button`
  width: 150px;
  height: 40px;
  border-radius: 25px;
  border: unset;
  background-color: green;
  color: white;
  border: 1px solid black;
  cursor: pointer;
`;