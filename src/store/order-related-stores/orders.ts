import { flow, Instance, types , cast ,isAlive} from 'mobx-state-tree';


const User = types.model("User" , {
    id : types.number,
    username : types.string,
    phone : types.string
})

const OrderErrorMessage = types.model("OrderErrorMessage" , {
    code : types.string,
    message : types.string
})

export const OrderDataItems = types.model("OrderDataItem" , {
    extra_id: types.string,
    pickup_point: types.number,
    droppof_point: types.number,
    title: types.string,
    toppings : types.array(types.string),
    cost_value: types.string,
    cost_currency: types.string,
    quantity: types.number
})

const OrderData = types.model("OrderData" , {
    id : types.string,
    corp_client_id : types.string,
    items : types.optional( types.array( OrderDataItems ) , [] ),
    current_point_id : types.number,
    status : types.string,
    error_messages : types.optional( types.array( OrderErrorMessage ) , [] ),
    created_at : types.Date,
})

export const Order = types.model("Order" , {
    id : types.optional(types.number,0),
    claim_id : types.string,
    data :  OrderData,
    totalPrice : types.number,
    comment : types.optional( types.string , "" ),
    comment2: types.optional(types.string, ""),
    floor: types.optional(types.string, ""),
    type : types.optional( types.string , "" ),
    user : User,
    pickup_code : types.string
})

type OrderStatusType = "performer_lookup" | "performer_found" | "pickuped" | "delivered" | "delivered_finish" | "cancelled"

export const OrderList = types.model("OrderList" , {
    list : types.optional( types.array( Order ) , [] )
})
.actions( self => ({
    setList : ( orderList : any ) =>  {
            
            // console.log('setup',orderList);
            
        const diffList = []
        if(orderList.type != 'Самовывоз' ){
        if( orderList.length > self.list.length )
            {
                for( let i = 0; i < orderList.length ; i++ )
                {
                    const isFound = self.list.find( o => o.id === orderList[i].id )
                    if( !isFound )
                    {
                        diffList.push( orderList[i] )
                    } 
                }
            }
        if ( self.list.length === orderList.length )
        {
            for( let i = 0; i < orderList.length ; i++ )
                {
                    const isFound = self.list.find( o => o.id === orderList[i].id )
                    if( !isFound )
                    {
                        diffList.push( orderList[i] )
                    } 
                }
        }

        if( orderList.length < self.list.length )
        {
            for( const ol of orderList )
            {
                const isFound = self.list.find( o => o.id === ol.id );
                if( !isFound )
                {
                    diffList.push( ol )
                } 
            }
        }

        self.list = cast([...self.list , ...diffList]);
        localStorage.setItem("printedLabelsIds" , JSON.stringify( [ ...self.list , ...diffList ].map( i => i.id ) ))
        return diffList}
        else{
            if(orderList.data){
                if(self.list.length == 0){
                    self.list.push(orderList)
                }else{
                    let bool = true;
                    let change_status:any;
                    self.list.map((e,i)=>{
                        if(e.claim_id == orderList.claim_id){
                            if(e.data.status != orderList.data.status){
                                change_status = {
                                    status: orderList.data.status,
                                    number: i
                                }
                            }
                            bool = false;
                        }
                    })
                    if(change_status){
                        self.list[change_status.number].data.status = change_status.status
                    }
    
                    if(bool)
                        self.list.push(orderList)
                }           
            } 
        }
        
    },
    flush() {
        isAlive(self) ? self.list = [] as any : null;
      },
    changeOrderStatus : ( orderId : number , status : OrderStatusType ) => {
        const orderIndex = self.list.findIndex( o => o.id === orderId );
        const order = self.list[orderIndex];

        order.data.status = status
        self.list[orderIndex] = order;
    },
    UpdateStatusInplace(uuid,type,status,){
        if(type === 'Самовывоз'){
            console.log(status)
            const orderIndex = self.list.findIndex( e => e.claim_id == uuid)
            const order = self.list[orderIndex]
            
            order.data.status = status
            self.list[orderIndex] = order;
        }

    }
}) )
.views( self => ({
    getCancelled : () => {
        return self.list.filter( item => item.data.status === "cancelled" )
    },
    getDelivered : () => {
        return self.list.filter( item => item.data.status === "delivered" || item.data.status === "delivered_finish"  )
    },
    getInDelivery : () => {
        return self.list.filter( item => item.data.status === "pickuped" )
    },
    getInplace : () =>{
        return self.list.filter( item => item.type === "Самовывоз" )
    }
    ,
    getList : () => {
        return self.list
    },
    getFinished : () => {
        return self.list.filter( item => item.data.status === 'finished')
    }, 
    getInWork : () => {
        return self.list.filter( item => item.data.status === 'coocking')
    },
    GetOrdersByUser(userId: Number){
        let orders = [];
        orders = self.list.filter((e) => e.user.id == userId)
        return orders
    }
}) )

export type IOrderList = Instance<typeof OrderList>
export type IOrder = Instance<typeof Order>
export type IOrderData = Instance<typeof OrderData>
export type IOrderDataItem = Instance<typeof OrderDataItems>