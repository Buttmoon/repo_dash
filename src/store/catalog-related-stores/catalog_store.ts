import { Alert } from '@mui/material';
import { types, Instance, SnapshotOut, isAlive } from 'mobx-state-tree';
import { CatalogService } from 'services/catalogs.service';
import { usePersistentStore } from 'store';
const Price = types.model({
    id: types.number,
    size: types.string,
    price: types.string
})
const Topings = types.model({
    id:types.number,
    toppingName: types.string,
    price: types.string
})
const ImportantDops = types.model({
    // id:types.number,
    name:types.string
})
const ProdCatalog = types.model({
    id:types.number,
    name:types.string
})

const Milk = types.model({
    // id:types.number,
    toppingName: types.string,
    price: types.string
})
const Store = types.model({
    building:types.string,
    city:types.string,
    colse:types.string,
    cordinations:types.string,
    distance:types.string,
    flat:types.string,
    floor:types.string,
    id:types.number,
    image:types.string,
    licence: types.maybeNull(types.string),
    location:types.string,
    open:types.string,
    phone:types.string,
    status:types.boolean,
    street:types.string,
    unit:types.string
})
const Status = types.model({
    id:types.number,
    status:types.boolean,
    store:types.maybeNull(Store)
})
const Products = types.model({
    id: types.number,
    Catalog:types.maybeNull(ProdCatalog),
    Prices: types.optional(types.array(Price), []),
    OldPrices: types.maybeNull(types.array(Price)),
    tags: types.optional(types.array(types.string), []),
    img: types.string,
    name: types.string,
    status: types.optional(types.array(Status), []),
    additionalTopping: types.optional(types.array(Topings),[]),
    cream: types.optional(types.array(ImportantDops), []),
    milk:types.optional(types.array(Milk),[]),
    temperature: types.optional(types.array(ImportantDops), []),

    // product_id: types.number,
    // count: types.optional(types.number, 1),
    

})
const Catalog = types.model({
    id: types.number,
    name: types.string,
    Stores: types.optional(types.array(types.number), [0]),
    Products: types.optional(types.array(Products), []),
    licence: types.maybeNull(types.string)
})
const Catalogs = types.model({
    Catalogs: types.optional(types.array(Catalog), []),
}).actions((self) => ({
    setCatalogs(payload: any) {
        // console.log(payload)
        try {
            self.Catalogs = payload;
        } catch (error) {
             console.log("setCatalogs error:", error);
        }
    },
    // findOne({ id }: { id: number; }) {
    findOne({ id }: { id: number; }) {
        try {
            let _All = Array().concat(self.Catalogs?.map((e: any) => e.products)).flat();
            return _All.find(e => e.id == id);
        } catch (error) {
            return error;
        }
    },
    async findOneAsync({ id }: { id: number; }) {
        try {
            let _All = Array().concat(self.Catalogs?.map((e: any) => e.products)).flat();
            return _All.find(e => e.id == id);
        } catch (error) {
            return error;
        }
    },
    findOneFortags({ id }: { id: number; }) {
        try {
            let _All = Array().concat(self.Catalogs?.map((e: any) => e.products)).flat();

            return _All.find(e => e.product_id == id);
        } catch (error) {
            return error;
        }
    },
    findOneForPanel({ id }: { id: number; }) {
        return new Promise((resolve, reject) => {
            try {
                if(isAlive(self)){
                    let _All = Array().concat(self.Catalogs?.map((e: any) => e.products)).flat();
                    resolve(_All.find(e => e.product_id == id));
                } else {
                    throw new Error("none")
                }
            } catch (error) {
                reject(error);
            }
        })
    },
    GetCurrProduct(id:number,prod_id:number){
        let a: any;
        if(isAlive(self)){
            self.Catalogs.map((c,catalogs)=>{
                if(c.id == id){
                    c.Products.map((p,products)=>{
                        if(p.id == prod_id){
                            a = p
                        }
                    })
                }
            })
        }
        return a;
    }
,
    GetStatus(id:number,prod_id:number,store_id:number){
        console.log('get_status',id,prod_id)
        let a : any;
        if(isAlive(self)){
            self.Catalogs.map((c,catalogs)=>{
                if(c.id == id){
                    c.Products.map((p,products)=>{
                        if(p.id == prod_id){
                            p.status.map((s,store)=>{
                                if(s.id == store_id){
                                    a = s.status
                                }
                            })
                        }
                    })
                }
            })
        }
        return a;
    }
,
    ProductsList(id:number){
        let a ;
        // return self.Catalogs.filter( cat => cat.id === id )

        if(isAlive(self)){
            self.Catalogs.map((e,i)=>{
                if(e.id == id)
                    a  = e.Products
            })
        }
        return a;
    },

    //get another one comp
    SetGetProductsPropety(
                    id:number|string,
                    prod_id:string|number,
                    array:any,
                    container:'toppings'|'milk'|'cream'|'temperature'|'tags'|'get'
    ){
        let cat;
        let prod;
        let a = new Array();
        if(isAlive(self)){
            self.Catalogs.map((c,catalogs)=>{
                if(c.id == id){
                    cat = catalogs;
                    c.Products.map((p,products)=>{
                        if(p.id == prod_id){
                            prod = products
                        }
                    })
                }
            })
            if(array != 'toppings' && array != 'milk' && array != 'cream'&& array != 'temperature' && array != 'tags')  
         {   
            if(container == 'toppings'){
                let b = self.Catalogs[cat].Products[prod].additionalTopping
                b.push(array)
                self.Catalogs[cat].Products[prod].additionalTopping = b
                a = self.Catalogs[cat].Products[prod].additionalTopping

            }else if(container == 'milk'){
                let b = self.Catalogs[cat].Products[prod].milk
                b.push(array)
                self.Catalogs[cat].Products[prod].milk = b
                a = self.Catalogs[cat].Products[prod].milk

                // self.Catalogs[cat].Products[prod].milk.push(array);

            }else if(container == 'cream'){
                let b = self.Catalogs[cat].Products[prod].cream
                b.push(array)
                self.Catalogs[cat].Products[prod].cream = b
                a = self.Catalogs[cat].Products[prod].cream
                // self.Catalogs[cat].Products[prod].cream.push(array);

            }else if(container == 'temperature'){
                let b = self.Catalogs[cat].Products[prod].temperature
                b.push(array)
                self.Catalogs[cat].Products[prod].temperature = b
                a = self.Catalogs[cat].Products[prod].temperature
                // self.Catalogs[cat].Products[prod].temperature.push(array);

            }else if(container == 'tags'){
                let b = self.Catalogs[cat].Products[prod].tags
                b.push(array)
                self.Catalogs[cat].Products[prod].tags = b
                a = self.Catalogs[cat].Products[prod].tags
                // self.Catalogs[cat].Products[prod].tags.push(array);
            }
        }

        else if(container == 'get'){
            if(array == 'toppings'){
                console.log('toppings',self.Catalogs[cat].Products[prod].additionalTopping)
               a = self.Catalogs[cat].Products[prod].additionalTopping
            }else if(array == 'milk'){
                a = self.Catalogs[cat].Products[prod].milk
            }else if(array == 'cream'){
                a = self.Catalogs[cat].Products[prod].cream
            }else if(array == 'temperature'){
                a = self.Catalogs[cat].Products[prod].temperature
            }else if(array == 'tags'){
                a = self.Catalogs[cat].Products[prod].tags
            }
            // array != 'cream'&& array != 'temperature'&& array != 'tags'
        }
        return a;
        }
        
    },
    SetProductStatus(id:number,prod_id:number,store_id:number,status:boolean){
        let cat;
        let prod;
        let str;
        if(isAlive(self)){
            self.Catalogs.map((c,catalog)=>{
                if(c.id == id){
                    cat = catalog;
                    c.Products.map((p,product)=>{
                        if(p.id == prod_id){
                            prod = product;
                            p.status.map((s,stores)=>{
                                if(s.id == store_id){
                                    str = stores;
                                    console.log(self.Catalogs[catalog].Products[product].status[stores].store.id)
                                    // console.log(self.Catalogs[catalog].Products[product].name , status)
                                    console.log(status , ' : ', self.Catalogs[catalog].Products[product].status[stores].status )
                                    self.Catalogs[catalog].Products[product].status[stores].status = !status

                                }
                            })
                        }
                    })
                }
            })
            return {
                prod_id:prod_id,
                store:self.Catalogs[cat].Products[prod].status[str].store.id,
                status:self.Catalogs[cat].Products[prod].status[str].status
            }
            // SendUpdateStatus(prod_id,store_id, self.Catalogs[cat].Products[prod].status[str].status);


        }
    },
    removeProduct(id:number,prod_id: number){
        var curr_prod = new Array();
        let curr_catalog;
        if(isAlive(self)){
            self.Catalogs.map((e,i)=>{
                if(e.id == id){
                    curr_catalog = i;
                    e.Products.map((s,b) =>{
                        if(s.id !== prod_id){
                            curr_prod.push(s);
                            // console.log('ok', curr_prod)
                        }
                    })
                }
            })
        }
        self.Catalogs[curr_catalog].Products = curr_prod as any
    },
    addProduct(id:number,name:string){
        let new_id = 0;
        let curr_catalog = 0;
        let check = true;
        let prods;
        if(isAlive(self)){
            self.Catalogs.map((e,i)=>{
                if(e.id == id){
                    curr_catalog = i;
                    prods = e.Products;
                }
            })
            prods.map((e)=>{
                if(e.name == name)
                    check = false
                if(e.id >= new_id)
                    new_id = e.id+1;
            })
            if(check){
                try {
                    let a ={
                        id: new_id,
                        // Catalog:types.optional(types.array(ProdCatalog), []),
                        // Prices: types.optional(types.array(Price), []),
                        // OldPrices: types.maybeNull(types.array(Price)),
                        // tags: types.optional(types.array(types.string), []),
                        img: "https://res.cloudinary.com/dxjubrqnd/image/upload/q_auto:eco/v1655716687/pimstea/catalog_200622/Tropical_vibes_2_isswbe.jpg",
                        name: name,
                        // status:false,
                        // additionalTopping: types.optional(types.array(Topings),[]),
                        // cream: types.optional(types.array(ImportantDops), []),
                        // milk:types.optional(types.array(Milk),[]),
                        // temperature: types.optional(types.array(ImportantDops), []),
                    }

                    self.Catalogs[curr_catalog].Products.push(a)
                } catch (error) {
                    console.log(error)
                }
                
                return {
                    msg:'Ok',
                    error:false
                }

            }else{
                return {
                    msg:'Такой чай уже есть',
                    error:true
                }
            }


        }
    },
    GetCatalogsIdName(){
        let a = new Array();

        if(isAlive(self)){ 
            self.Catalogs.map((e)=>{
                a.push({
                    id:e.id,
                    name:e.name
                })
            })
        }
        return a;
    }
    ,
    removeCatalog(id:number){
        let _All = new Array();

        if(isAlive(self)){
            self.Catalogs.map((e)=>{
                if(e.id !== id){
                    _All.push(e)
                }
            })
        }
        self.Catalogs = _All as any
    },
    addCatalog(name:string){
        let new_id = 0;
        let check = true;
        if(isAlive(self)){
            self.Catalogs.map((e)=>{
                if(e.name == name){
                    check = false
                }
                if(e.id > new_id )
                    new_id = e.id+1;
            })
        }
        
       if(check){
        try {
            let a = {
                id: new_id,
                name: name,
                Stores: [],
                Products: [],
                licence: ''
            };
            self.Catalogs.unshift(a);
        } catch (error) {
            console.log('error',error)
        }
        return {
            msg:'Ok',
            error:false
        };
       }else{
        return {
            msg:'Элемент с таким именем уже добавлен',
            error: true
        }
       }
       

    }

}))
    .views(self => ({
        allProducts: () => Array().concat(self.Catalogs?.map((e: any) => e.products)),
        product({ id, name }: { id: number; name: string; }) {
            try {
                let _All = Array().concat(self.Catalogs?.map((e: any) => e.products));
                return _All.find(e => e.id == id);
            } catch (error) {
                return error;
            }
        },

        Catalogslist() {
            return self.Catalogs || [];
        }
    }))

interface TypeCatalogs extends Instance<typeof Catalogs> { }
interface CatalogsType extends SnapshotOut<typeof Catalogs> { }
export { Catalogs };
export type { TypeCatalogs, CatalogsType };