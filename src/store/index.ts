import {
  types,
  SnapshotOut,
  Instance,
  onSnapshot,
  IStateTreeNode,
  IAnyType,
  applySnapshot,
} from 'mobx-state-tree';
// import { flow, Instance, types,SnapshotOut, } from "mobx-state-tree";
import { AuthService } from 'services/auth.service';

import { MachineModel } from './application-related-stores/machine';

import createPersistentStore from 'mst-persistent-store';
import { Catalogs } from './catalog-related-stores/catalog_store';
import { Banners } from './banners-related-stores/banners';
import { Shops } from './shops-related-stores/Shops';
import { Cards } from './card-related-stores/cards';
import { OrderList } from './order-related-stores/orders';
import { InplaceList } from './inplace-related-stores/inplace';
import { UserList } from './user-related-store/user-store';
import { StopList } from './stop-list-related-store/stopListStore';

export type IRootStore = Instance<typeof RootStore>;

const initialState = {
  cardsStore: {},
  catalogsStore: {},
  BannersStore: {},
  ShopsStore: {},
  InplaceStore: {},
};
export const RootStore = types
  .model('RootStore', {
    machine: types.optional(MachineModel, {} as any),
    hydrated: types.boolean,
    cardsStore: types.optional(Cards, {} as any),
    catalogsStore: types.optional(Catalogs, {} as any),
    BannersStore: types.optional(Banners, {} as any),
    ShopsStore: types.optional(Shops, {}),
    orderStore: types.optional(OrderList, { list: [] }),
    InplaceStore: types.optional(InplaceList, { list: [] }),
    UsersStore: types.optional(UserList, { users: [] }),
    StopListStore: types.optional(StopList, {} as any),
  })
  .actions((self) => ({
    hydrate: () => {
      self.hydrated = true;
    },
    reset: () => {
      applySnapshot(self, initialState);
    },
  }));
const [PersistentStoreProvider, usePersistentStore] = createPersistentStore(
  RootStore,
  {
    machine: {},
  },
  {
    hydrated: false,
  },
  {
    logging: false,
    devtool: false,
  }
);
export { PersistentStoreProvider, usePersistentStore };
