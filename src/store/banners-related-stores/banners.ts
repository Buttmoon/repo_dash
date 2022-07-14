import { types, Instance, SnapshotOut } from 'mobx-state-tree';

// const Shop = types.model({
//     id: types.optional(types.number, 1111),
//     image: types.maybeNull(types.string),
//     distance: types.maybeNull(types.string),
//     location: types.maybeNull(types.string),
//     city: types.maybeNull(types.string),
//     street:types.maybeNull(types.string),
//     building:types.maybeNull(types.string),
//     flat: types.maybeNull(types.string),
//     floor: types.maybeNull(types.string),
//     unit: types.maybeNull(types.string),
//     colse: types.maybeNull(types.string),
//     cordinations: types.maybeNull(types.string),
//     open: types.maybeNull(types.string),
//     status: types.optional(types.boolean, false),
//     phone: types.maybeNull(types.string)
//   })

const BannerType = types.model({
    id: types.optional(types.number, 0),
    src: types.optional(types.string, ' '),
    title: types.optional(types.string , '')
})
const Banners = types.model({
    list: types.maybeNull(types.array(BannerType)),
}).actions((self) => ({
    setBanners(payload: any) {
        console.log('payload')
      try {
        self.list = payload
      } catch (error) {
          console.warn(error);
      }
    },
}))
.views(self=>({
    Bannerslist(){
        return self.list || [
            "https://res.cloudinary.com/dupagadir/image/upload/s--EG-FVmH_--/c_scale,h_220,w_375/v1635789319/pimstea/e077fe2214784115377246507d79228a_slklvf.jpg",
            "https://res.cloudinary.com/dupagadir/image/upload/s--IQZFVhoY--/c_scale,h_220,w_375/v1635789408/pimstea/f1e76203941cc1b866ad3a84e23be8f6_kx3gid.jpg",
        ];
    }
}))

interface typeBanner extends Instance<typeof BannerType>{}
interface TypeBanners extends Instance<typeof Banners> { }
interface BannersType extends SnapshotOut<typeof Banners> { }
export { Banners, TypeBanners, BannersType };