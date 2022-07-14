import { flow, Instance, types , cast } from 'mobx-state-tree';


const User = types.model("User" , {
    id : types.number,
    username : types.string,
    phone : types.string
})

const OrderErrorMessage = types.model("OrderErrorMessage" , {
    code : types.string,
    message : types.string
})

const OrderDataItems = types.model("OrderDataItem" , {
    extra_id: types.string,
    pickup_point: types.number,
    droppof_point: types.number,
    title: types.string,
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
    id : types.number,
    claim_id : types.string,
    data :  OrderData,
    totalPrice : types.number,
    comment : types.optional( types.string , "" ),
    type : types.optional( types.string , "" ),
    user : User,
    pickup_code : types.string
})

export const OrderList = types.model("OrderList" , {
    list : types.optional( types.array( Order ) , [] )
})
.actions( self => ({
    setList : ( orderList : IOrder[] ) => {
        const castedOrderList :IOrder[] = [];
        
    }
}) )

export type IOrderList = Instance<typeof OrderList>
export type IOrder = Instance<typeof Order>
export type IOrderData = Instance<typeof OrderData>