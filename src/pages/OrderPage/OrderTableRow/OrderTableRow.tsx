import { EditIcon } from 'components/Icons/EditIcon';
import { Chevron } from 'components/Icons/Chevron';
import { FC, useState, useEffect } from 'react';
import { usePersistentStore } from 'store';
import { IOrder } from 'store/order-related-stores/orders';

interface OrderTableRowProps {
  showModalWindow: Function;
  order: IOrder;
  setOrder: Function;
}
import { InplaceService } from 'services/catalogs.service';
import { selectClasses } from '@mui/material';

export const OrderTableRow: FC<OrderTableRowProps> = ({
  order,
  showModalWindow,
  setOrder,
}: OrderTableRowProps) => {
  const store = usePersistentStore();
  const inplaceService = new InplaceService(store.machine.ssid);

  function Notification() {
    const player = new Audio(
      'https://zvukogram.com/mp3/cats/1363/yamete_kudasai.mp3'
    );
    console.log('try to sound');
    player.play().catch((e) => console.log('error:', e));
    return;
  }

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

  const selectClassRow = (status: string) => {
    if (
      status == 'printed' ||
      status == 'accepted' ||
      status == 'waiting' ||
      status == 'coocking'
    ) {
      return 'new-row';
    }
    if (status == 'finished') {
      return 'completed-row';
    }
    if (status == 'cancelled') {
      return 'cancelled-row';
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
      return 'Готовится';
    }
    if (status == 'waiting') {
      return 'В доставке';
    }
    if (status == 'finished') {
      return 'Завершен';
    }
  };
  const [status, setStatus] = useState(order.data.status);

  useEffect(() => {
    const currentTime = new Date();
    if (
      currentTime.getTime() - order.data.created_at.getTime() >= 15 * 60000 &&
      order.data.status != 'finished' &&
      currentTime.getTime() - order.data.created_at.getTime() <= 30 * 60000
    ) {
      alert(
        'Прошло более 15 минут с заказа №' +
          order.pickup_code +
          '. Заказ скоро должен быть выдан!'
      );
    }
    if (
      currentTime.getTime() - order.data.created_at.getTime() >= 30 * 60000 &&
      order.data.status != 'finished'
    ) {
      alert(
        'Прошло больше 30 минут с заказа №' +
          order.pickup_code +
          ', срочно выдавайте заказ!'
      );
    }
  }, [status]);

  useEffect(() => {
    setTimeout(() => {
      if (order.data.status != 'finished') {
        alert(
          'Прошло более 15 минут с заказа №' +
            order.pickup_code +
            '. Заказ скоро должен быть выдан!'
        );
      }
    }, 15 * 60000);
    setTimeout(() => {
      if (order.data.status != 'finished') {
        alert(
          'Прошло больше 30 минут с заказа №' +
            order.pickup_code +
            ', срочно выдавайте заказ!'
        );
      }
    }, 30 * 60000);
  }, []);
  //   if (order.data.created_at.getTime - new Date().getTime)

  useEffect(() => {
    let interval;
    if (order.data.status == 'accepted' || order.data.status == 'printed') {
      interval = setInterval(Notification, 5 * 1000);
    }
    return () => clearInterval(interval);
  }, [order.data.status]);
  return (
    <tr className={`table--data-row  ${selectClassRow(status)}`}>
      <td> {order.pickup_code} </td>
      <td> {order.user.username} </td>
      <td>
        {' '}
        {order.data.created_at.getDate() +
          '.' +
          (Number(order.data.created_at.getMonth()) + 1).toString() +
          '.' +
          order.data.created_at.getFullYear()}{' '}
        {`${order.data.created_at.toLocaleTimeString()}`}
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
      <td className={`order-status`}>
        {' '}
        <div
          style={{
            cursor: 'pointer',
            margin: '0px 30px',
            width: 'fit-content',
          }}
          onClick={() => {
            if (order.type === 'Самовывоз' && order.claim_id) {
              let data = store.InplaceStore.GetOne(order.claim_id);
              // console.log(data);
              if (order.data.status == 'accepted') {
                store.InplaceStore.UpdateProductStatus(
                  order.claim_id,
                  'printed'
                );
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
                  'accepted'
                );
                store.orderStore.UpdateStatusInplace(
                  order.claim_id,
                  order.type,
                  'accepted'
                );
                setStatus('accepted');

                update(data.uuid, data.data2, 'accepted');
              } else if (order.data.status == 'coocking') {
                store.InplaceStore.UpdateProductStatus(
                  order.claim_id,
                  'printed'
                );
                store.orderStore.UpdateStatusInplace(
                  order.claim_id,
                  order.type,
                  'printed'
                );
                setStatus('printed');

                update(data.uuid, data.data2, 'printed');
              } else if (
                order.data.status == 'waiting' ||
                order.data.status == 'wairing'
              ) {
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
              } else if (order.data.status == 'finished') {
                store.InplaceStore.UpdateProductStatus(
                  order.claim_id,
                  'waiting'
                );
                store.orderStore.UpdateStatusInplace(
                  order.claim_id,
                  order.type,
                  'waiting'
                );
                setStatus('waiting');

                update(data.uuid, data.data2, 'waiting');
              }
            }
          }}
        >
          <Chevron style={{ transform: 'rotate(90deg)' }} />
        </div>
        <div
          className={selectClass(status)}
          style={{ cursor: 'pointer', margin: 'unset' }}
          onClick={() => {
            if (order.type === 'Самовывоз' && order.claim_id) {
              let data = store.InplaceStore.GetOne(order.claim_id);
              // console.log(data);
              if (order.data.status == 'accepted') {
                store.InplaceStore.UpdateProductStatus(
                  order.claim_id,
                  'printed'
                );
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
                store.InplaceStore.UpdateProductStatus(
                  order.claim_id,
                  'waiting'
                );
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
          <span> {setStatusInPlace(status)} </span>{' '}
        </div>{' '}
      </td>
    </tr>
  );
};
