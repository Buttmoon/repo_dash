import { EditIcon } from "components/Icons/EditIcon"
import { FC, useState } from "react"
import { usePersistentStore } from "store"
import { IOrder } from "store/order-related-stores/orders"

interface OrderTableRowProps{
    showModalWindow : Function
    order : IOrder
    setOrder :  Function
}
import { InplaceService} from "services/catalogs.service";

export const OrderTableRow : FC<OrderTableRowProps> = ({ order , showModalWindow , setOrder } : OrderTableRowProps) => {

    const store = usePersistentStore();
    const inplaceService = new InplaceService(store.machine.ssid);

    const update = async (uuid,data,status) =>{
        let _answer = await inplaceService.update(uuid,data,status)
        console.log('otvetil: =',_answer)
    }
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
    const [status , setStatus] =useState(order.data.status);
    let it = order.data.status;

    return (
        <tr className="table--data-row" > 
            <td> { order.id } </td>
            <td> { order.user.id } </td>
            <td> { order.data.created_at.getDate()+1 + "/" +( Number(order.data.created_at.getMonth())+1 )+ "/" + order.data.created_at.getFullYear() } </td>
            <td> { order.pickup_code} </td>
            <td className = "order-type"> { order.type } </td>
            <td> { order.totalPrice + " ₽"} </td>
            <td className = "order-edit" onClick={() => { showModalWindow() ; setOrder(order) }} > <EditIcon/> </td>
            <td className = "order-status" onClick={()=>{
                if(order.type === 'Самовывоз' && order.claim_id){
                    let data = store.InplaceStore.GetOne(order.claim_id)
                    console.log(data);
                    if(order.data.status == 'printed'){
                        store.InplaceStore.UpdateProductStatus(order.claim_id,'coocking')
                        store.orderStore.UpdateStatusInplace(order.claim_id, order.type , 'coocking')
                        setStatus('coocking')

                        update(data.uuid,data.data2,'coocking')
                    }
                    else if(order.data.status == 'coocking'){
                        store.InplaceStore.UpdateProductStatus(order.claim_id,'waiting')
                        store.orderStore.UpdateStatusInplace(order.claim_id, order.type , 'waiting')
                        setStatus('waiting')

                        update(data.uuid,data.data2,'waiting')

                    }
                    else if(order.data.status == 'waiting' || order.data.status == 'wairing'){
                        store.InplaceStore.UpdateProductStatus(order.claim_id,'finished')
                        store.orderStore.UpdateStatusInplace(order.claim_id, order.type , 'finished')
                        setStatus('finished')

                        update(data.uuid,data.data2,'finished')

                    }
                }
            }}> <div> <span className = { selectClass(status ) }> { 
            it == "accepted" ?
                    "Принят" 
                : 
            it == "printed" ?
                "Напечатан"
                :
            it == "coocking" ?
                "Готовится"
                :
            it == "waiting" ?
                "Ожидание" :
            it == "finished" ?
                "Закончено"
                :
            order.data.status
            
            } </span> </div> </td>
        </tr>
    )
}