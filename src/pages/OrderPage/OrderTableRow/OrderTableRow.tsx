import { EditIcon } from "components/Icons/EditIcon"
import { FC } from "react"
import { IOrder } from "store/order-related-stores/orders"

interface OrderTableRowProps{
    showModalWindow : Function
    order : IOrder
    setOrder :  Function
}

export const OrderTableRow : FC<OrderTableRowProps> = ({ order , showModalWindow , setOrder } : OrderTableRowProps) => {


    const selectClass = ( status : string ) => 
    {
        if( status === 'в доставке' )
        {
            return 'in-delivery'
        }

        if( status === 'готовится' )
        {
            return 'in-process'
        }
        if( status === 'доставлено' )
        {
            return 'completed'
        }
        if( status === 'отменено' )
        {
            return 'cancelled'
        }
    }

    return (
        <tr className="table--data-row" > 
            <td> { order.id } </td>
            <td> { order.user.id } </td>
            <td> { order.data.created_at.getDate() + "/" + order.data.created_at.getMonth() + "/" + order.data.created_at.getFullYear() } </td>
            <td> { order.pickup_code} </td>
            <td className = "order-type"> { order.type } </td>
            <td> { order.totalPrice + " ₽"} </td>
            <td className = "order-edit" onClick={() => { showModalWindow() ; setOrder(order) }} > <EditIcon/> </td>
            <td className = "order-status"> <div> <span className = { selectClass( order.data.status ) }> { order.data.status } </span> </div> </td>
        </tr>
    )
}