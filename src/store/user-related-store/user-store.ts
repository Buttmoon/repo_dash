import { NonEmptyDateRange } from '@mui/lab/DateRangePicker/RangeTypes';
import { types } from 'mobx-state-tree';

const InplaceItem = types.model('InpalceItem', {
  data: types.optional(types.string, ''),
  status: types.maybeNull(types.string),
  uuid: types.optional(types.string, ''),
});

const ClaimItem = types.model('ClaimItem', {
  claimid: types.string,
  data: types.maybeNull(types.string),
  id: types.number,
});

const FavItem = types.model({
  id: types.optional(types.string, ''),
  product_id: types.string,
  img: types.string,
});

const User = types
  .model('User', {
    avatar: types.maybeNull(types.string),
    fingerprint: types.maybeNull(types.string),
    geo: types.maybeNull(types.string),
    id: types.optional(types.number, 0),
    phone: types.maybeNull(types.string),
    username: types.maybeNull(types.string),
    vk_id: types.maybeNull(types.string),
    Inplaces: types.optional(types.array(InplaceItem), []),
    Claims: types.optional(types.array(ClaimItem), []),
    Favs: types.optional(types.array(FavItem), []),
    middleCheck: types.optional(types.number, 0),
    firstOrder: types.optional(types.Date, new Date()),
    lastOrder: types.optional(types.Date, new Date(-8640000000000000)),
  })
  .actions((self) => ({
    getMiddleCheck() {
      if (self.Inplaces.length != 0) {
        let totalPrice = 0;
        self.Inplaces.map((e) => {
          let a = JSON.parse(JSON.parse(e.data));
          if (Array.isArray(a.items)) {
            a.items.map((i) => {
              //   console.log(i.price);
              totalPrice += Number(i.price);
            });
          }
        });
        self.middleCheck = totalPrice / self.Inplaces.length;
      }
    },
    getFirstOrder() {
      if (self.Inplaces.length != 0) {
        let firstOrder = new Date();
        self.Inplaces.map((e) => {
          let a = JSON.parse(JSON.parse(e.data));
          if (new Date(Date.parse(a.date)) < firstOrder)
            firstOrder = new Date(Date.parse(a.date));
        });
        self.firstOrder = firstOrder;
      }
    },
    getLastOrder() {
      if (self.Inplaces.length != 0) {
        let lastOrder = new Date(-8640000000000000);
        self.Inplaces.map((e) => {
          let a = JSON.parse(JSON.parse(e.data));
          if (new Date(a.date) > lastOrder) lastOrder = new Date(a.date);
        });
        self.lastOrder = lastOrder;
      }
    },
  }));

export const UserList = types
  .model({
    users: types.optional(types.array(User), []),
  })
  .actions((self) => ({
    setUserList: (payload: any) => {
      self.users = payload;
    },
    setAllMiddleCheck: () => {
      self.users.map((e) => {
        e.getMiddleCheck();
      });
    },
    sortByName: () => {
      self.users = self.users.sort((a, b) => {
        return a.username.localeCompare(b.username);
      });
    },
    setAllFirstOrder: () => {
      self.users.map((e) => {
        e.getFirstOrder();
      });
    },
    setAllLastOrder: () => {
      self.users.map((e) => {
        e.getLastOrder();
      });
    },
  }))
  .views((self) => ({
    getUserList() {
      if (self.users && self.users.length > 0) {
        return self.users.slice().sort((a, b) => {
          return a.username.localeCompare(b.username);
        });
      } else {
        return [];
      }
    },
  }));
