import { flow, Instance, types , cast, isAlive } from 'mobx-state-tree';

const Options = types.model('Toppings',{
    name:types.string,
    price:types.string
})

const InplaceItem = types.model('InplaceItem',{
    id:types.string,
    count:types.maybeNull(types.number),
    name:types.maybeNull(types.string),
    options:types.optional(types.array(Options),[]),
    price:types.maybeNull(types.string),
    product_id:types.maybeNull(types.string)
})

const InplaceData = types.model("InplaceData",{
    date:types.string,
    id:types.string,
    orderid:types.string,
    pickUp:types.string,
    user_name:types.string,
    user_phone:types.string,
    items:types.optional(types.array(InplaceItem),[])
})
const Inplace = types.model("Inplace",{
    uuid:types.string,
    status:types.string,
    data:InplaceData,
    data2:types.maybeNull(types.string)
})

interface InplaceType extends Instance<typeof Inplace>{ }
export const InplaceList = types.model("InplaceList",{
    list: types.optional(types.array(Inplace),[])
}).actions((self)=>({
    setList(payload: InplaceType ,json_data:string){
        if(isAlive(self)){
            if(self.list.length == 0){
                self.list.push({
                    uuid : payload.uuid,
                    status: payload.status,
                    data: payload.data,
                    data2: json_data
                })
            }else{
                let bool = true;
                self.list.map((e)=>{
                    if(e.uuid == payload.uuid)
                        bool = false;
                })
                if(bool)
                    self.list.push({
                        uuid : payload.uuid,
                        status: payload.status,
                        data: payload.data,
                        data2: json_data
                    })
            }
        }
        // console.log('pal',payload)
    },
    flush() {
        isAlive(self) ? self.list = [] as any : null;
      },
    UpdateProductStatus(uuid:string,status:string){
        console.log(uuid,status)
        let number ;
        if(isAlive(self) && self.list && self.list.length > 0){
            self.list.map((e,i)=>{
                if(e.uuid == uuid){
                    number = i;
                }
            })
        }
        
        if(number){
            console.log('self.list',self.list[number])
            self.list[number].status = status;
        }
    }
})).views((self)=>({
    ListInplaceOrder(){
        if(self.list && self.list.length > 0){
            return self.list;
        }else{
            return []
        }
    },
    ListOfCurrentStatus(status:"accepted"|"printed"|"waiting"|"finished"|"cancelled"|"coocking"){
        let product =[] ;
        self.list.map((e)=>{
            if(e.status == status){
                product.push(e)
            }
        })
        return product
    },
    GetOne(uuid){
        console.log(self.list)
        return self.list.find((e)=> e.uuid == uuid)
    }
}))

export type {InplaceType}