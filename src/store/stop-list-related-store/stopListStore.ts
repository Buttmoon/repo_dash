import { types } from 'mobx-state-tree';

const StopListItem = types.model({
  id: types.number,
  name: types.string,
  lastStop: types.optional(types.string, ''),
  catalogId: types.number,
  storeId: types.optional(types.number, 0),
});

export const StopList = types
  .model({
    list: types.optional(types.array(StopListItem), []),
  })
  .actions((self) => ({
    addItemToStopList: (product: any, _storeId: number) => {
      let bool = true;
      self.list.map((e) => {
        if (e.id == product.id) {
          bool = false;
        }
      });
      if (bool) {
        let item = {
          id: product.id,
          name: product.name,
          catalogId: product.Catalog.id,
          lastStop:
            new Date().toLocaleDateString() +
            ' ' +
            new Date().toLocaleTimeString(),
          storeId: _storeId,
        };
        self.list.push(item);
      }
    },
    removeItemFromStopList: (id: number) => {
      let newList = self.list.filter((el) => {
        return el.id != id;
      });

      let findIndex = self.list.findIndex((a) => a.id == id);
      findIndex != -1 && self.list == self.list.splice(findIndex, 1);
    },
  }))
  .views((self) => ({
    getStopList: () => {
      return self.list;
    },
  }));
