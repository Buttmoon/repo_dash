import { FC } from 'react';
import { IOrder } from 'store/order-related-stores/orders';
import './OrderCardModal.css';

interface OrderCardModalProps {
  active: boolean;
  setActive: Function;
  order: IOrder;
}

export const OrderCardModal: FC<OrderCardModalProps> = ({
  active,
  setActive,
  order,
}) => {
//   console.log(order);
  return (
    <div
      className={
        active
          ? 'order-card-modal--container active'
          : 'order-card-modal--container'
      }
      onClick={() => setActive(false)}
    >
      <div
        className={
          active
            ? 'order-card-modal--content active'
            : 'order-card-modal--content'
        }
        onClick={(e) => e.stopPropagation()}
      >
        <div className="content-row">
          <div className="label"> UUID заказа: </div>
          <div className="text"> {order?.data.id} </div>
        </div>

        <div className="content-row">
          <div className="label"> Время заказа: </div>
          <div className="text">
            {' '}
            {order.data.created_at.toLocaleTimeString()}{' '}
          </div>
        </div>

        <div className="content-row">
          <div className="label">Сумма заказа:</div>
          <div className="text"> {order.totalPrice + ' ₽'} </div>
        </div>

        {order.type == 'Самовывоз' ? (
          <div className="content-row">
            <div className="label">Клиент:</div>
            <div className="text">
              {' '}
              {order.user.username + ' ' + order.user.phone}{' '}
            </div>
          </div>
        ) : (
          <></>
        )}
        <div className="content-row">
          <div className="label">Этаж:</div>
          <div className="text"> {order.floor} </div>
        </div>
        <div className="content-row align-start">
          <div className="label">Кабинет:</div>
          <div className="text">
            {' '}
            <span>{order.comment}</span>{' '}
          </div>
        </div>
        <div className="content-row">
          <div className="label">Комментарий к заказу:</div>
          <div className="text"> {order.comment2} </div>
        </div>

        <div className="content-row align-start">
          <div className="label"> Товары: </div>
          <table className="products">
            <thead>
              <tr>
                {/* <th align="center"> Позициии </th> */}
                {/* <th align="center"> Объем </th> */}
              </tr>
            </thead>
            {order.data.items.map((prod) => (
              <>
                <tr>
                  <td align="center" valign="middle" width="70%">
                    {' '}
                    {prod.title}{' '}
                  </td>
                </tr>
                {prod.toppings.map((topping) => (
                  <tr>
                    <td align="center" valign="middle" width="70%">
                      {' '}
                      {topping}{' '}
                    </td>
                  </tr>
                ))}
              </>
            ))}
          </table>
        </div>
      </div>
    </div>
  );
};
