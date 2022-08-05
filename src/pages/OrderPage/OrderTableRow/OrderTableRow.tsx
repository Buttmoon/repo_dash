import { EditIcon } from 'components/Icons/EditIcon';
import { FC, useState } from 'react';
import { usePersistentStore } from 'store';
import { IOrder } from 'store/order-related-stores/orders';

interface OrderTableRowProps {
  showModalWindow: Function;
  order: IOrder;
  setOrder: Function;
}
import { InplaceService } from 'services/catalogs.service';

export const OrderTableRow: FC<OrderTableRowProps> = ({
  order,
  showModalWindow,
  setOrder,
}: OrderTableRowProps) => {
  const store = usePersistentStore();
  const inplaceService = new InplaceService(store.machine.ssid);

  const update = async (uuid, data, status) => {
    let _answer = await inplaceService.update(uuid, data, status);
    console.log('otvetil: =', _answer);
  };
  const selectClass = (status: string) => {
    if (status === 'waiting') {
      return 'in-delivery';
    }

    if (status === 'coocking') {
      return 'in-process';
    }
    if (status === 'finished') {
      return 'completed';
    }
    if (status === 'отменено') {
      return 'cancelled';
    }
    if (status == 'printed' || status == 'accepted') {
      return 'new';
    }
  };

  const setStatusInPlace = (status: string) => {
    if (status == 'accepted') {
      return 'Новый';
    }
    if (status == 'printed') {
      return 'Принят';
    }
    if (status == 'coocking') {
      return 'Готовиться';
    }
    if (status == 'waiting') {
      return 'В доставке';
    }
    if (status == 'finished') {
      return 'Завершен';
    }
  };
  const [status, setStatus] = useState(order.data.status);
  return (
    <tr className="table--data-row">
      <td> {order.pickup_code} </td>
      <td> {order.user.username} </td>
      <td>
        {' '}
        {order.data.created_at.getDate() +
          '.' +
          (Number(order.data.created_at.getMonth()) + 1).toString() +
          '.' +
          order.data.created_at.getFullYear()}{' '}
      </td>
      {/* <td> {order.pickup_code} </td> */}
      <td>{order.floor}</td>
      <td className="order-type"> {order.type} </td>
      <td> {order.totalPrice + ' ₽'} </td>
      <td
        className="order-edit"
        onClick={() => {
          showModalWindow();
          setOrder(order);
        }}
      >
        {' '}
        <EditIcon />{' '}
      </td>
      <td
        className="order-status"
        onClick={() => {
          if (order.type === 'Самовывоз' && order.claim_id) {
            let data = store.InplaceStore.GetOne(order.claim_id);
            // console.log(data);
            if (order.data.status == 'accepted') {
              store.InplaceStore.UpdateProductStatus(order.claim_id, 'printed');
              store.orderStore.UpdateStatusInplace(
                order.claim_id,
                order.type,
                'printed'
              );
              setStatus('printed');

              update(data.uuid, data.data2, 'printed');
            }
            if (order.data.status == 'printed') {
              store.InplaceStore.UpdateProductStatus(
                order.claim_id,
                'coocking'
              );
              store.orderStore.UpdateStatusInplace(
                order.claim_id,
                order.type,
                'coocking'
              );
              setStatus('coocking');

              update(data.uuid, data.data2, 'coocking');
            } else if (order.data.status == 'coocking') {
              store.InplaceStore.UpdateProductStatus(order.claim_id, 'waiting');
              store.orderStore.UpdateStatusInplace(
                order.claim_id,
                order.type,
                'waiting'
              );
              setStatus('waiting');

              update(data.uuid, data.data2, 'waiting');
            } else if (
              order.data.status == 'waiting' ||
              order.data.status == 'wairing'
            ) {
              store.InplaceStore.UpdateProductStatus(
                order.claim_id,
                'finished'
              );
              store.orderStore.UpdateStatusInplace(
                order.claim_id,
                order.type,
                'finished'
              );
              setStatus('finished');

              update(data.uuid, data.data2, 'finished');
            }
          }
        }}
      >
        {' '}
        <div className={selectClass(status)}>
          {' '}
          <span> {setStatusInPlace(status)} </span>{' '}
        </div>{' '}
      </td>
    </tr>
  );
};
