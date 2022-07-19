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
            return true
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
    },
    UpdateProduct(id:number,prod_id:number,container:'toppings'|'cream'|'milk'|'tags'|'price'|'oldPrice'|'name'|'temperature'|'img',payload:any){
        
        if(isAlive(self))
            switch (container) {
                case 'img':
                    {
                        self.Catalogs.find(e=>e.id==id).Products.find(p =>p.id == prod_id).img = payload

                    }
                    break;
                case 'temperature':
                    {
                        self.Catalogs.find(e=>e.id==id).Products.find(p =>p.id == prod_id).temperature = payload

                    }
                    break;
                case 'name':
                    {
                        self.Catalogs.find(e=>e.id==id).Products.find(p =>p.id == prod_id).name = payload
                    }
                    break;
                case 'toppings':
                    {

                        if(payload.type == 'name'){
                            console.log('payload',payload)
                            console.log( self.Catalogs.find(e=>e.id==id).Products.find(p =>p.id == prod_id).additionalTopping.find(a=>a.id == payload.id).toppingName )
                            self.Catalogs.find(e=>e.id==id).Products.find(p =>p.id == prod_id).additionalTopping.find(a=>a.id == payload.id).toppingName = payload.name
                        }else if(payload.type == 'price'){
                            self.Catalogs.find(e=>e.id==id).Products.find(p =>p.id == prod_id).additionalTopping.find(a=>a.id == payload.id).price = payload.name
                        }
                    }
                    break;
                case 'milk':
                    {
                        console.log('paylad',payload)
                        if(payload.type == 'name'){
                            self.Catalogs.find(e=>e.id==id).Products.find(p =>p.id == prod_id).milk.find(a=>a.toppingName == payload.old).toppingName = payload.name
                        }else if(payload.type == 'price'){
                            self.Catalogs.find(e=>e.id==id).Products.find(p =>p.id == prod_id).milk.find(a=>a.price == payload.old).price = payload.name
                        }
                    }
                    break;
                case 'cream':
                    {
                        self.Catalogs.find(e=>e.id==id).Products.find(p =>p.id == prod_id).cream.find(a=>a.name == payload.old).name = payload.name
                    }
                    break;
                case 'tags':
                    {
                        self.Catalogs.find(e=>e.id==id).Products.find(p =>p.id == prod_id).tags[payload.id] = payload.name
                    }
                    break;
                case 'price':
                    {
                        console.log('price',payload)
                        if(payload.type == 'size'){
                            self.Catalogs.find(e=>e.id==id).Products.find(p =>p.id == prod_id).Prices.find(a=>a.id == payload.id).size = payload.name
                        }else if(payload.type == 'price'){
                           console.log( self.Catalogs.find(e=>e.id==id).Products.find(p =>p.id == prod_id).Prices.find(a=>a.id == payload.id).price = payload.name)
                        }
                    }
                    break;
                case 'oldPrice':
                    {
                        console.log(payload)
                        if(payload.type == 'size'){
                            self.Catalogs.find(e=>e.id==id).Products.find(p =>p.id == prod_id).OldPrices.find(a=>a.id == payload.id).size = payload.name
                        }else if(payload.type == 'price'){
                            self.Catalogs.find(e=>e.id==id).Products.find(p =>p.id == prod_id).OldPrices.find(a=>a.id == payload.id).price = payload.name
                        }
                    }
                    break;
                default:
                    break;
            }
        
    }
    ,
    SetEmptyArryaProperty(id:number|string,prod_id:string|number,container:'toppings'|'cream'|'milk'|'tags'|'price'|'oldPrice'){
        if(isAlive(self)){
            switch (container) {
                case 'toppings':
                    self.Catalogs.find(e =>e.id == id).Products.find(p=>p.id == prod_id).additionalTopping.push({
                        id:Math.round(Math.random()*(999999-1)),
                        toppingName:'Наименование',
                        price:'Цена'
                    })
                    break;
                case 'milk':
                    self.Catalogs.find(e =>e.id == id).Products.find(p=>p.id == prod_id).milk.push({
                        // id:Math.round(Math.random()*(999999-1)),
                        toppingName:'Наименование',
                        price:'Цена'
                    })
                    break;
                case 'cream':
                    self.Catalogs.find(e =>e.id == id).Products.find(p=>p.id == prod_id).cream.push({
                        // id:Math.round(Math.random()*(999999-1)),
                        name:'Наименование',
                        // price:'Цена'
                    })
                    break;
                case 'tags':
                    self.Catalogs.find(e =>e.id == id).Products.find(p=>p.id == prod_id).tags.push(
                       'Наименование'
                    )
                    break;
                case 'price':
                    self.Catalogs.find(e =>e.id == id).Products.find(p=>p.id == prod_id).Prices.push({
                        id:Math.round(Math.random()*(999999-1)),
                        size:'Объем',
                        price:'Цена'
                    })
                    break;
                case 'oldPrice':
                    self.Catalogs.find(e =>e.id == id).Products.find(p=>p.id == prod_id).OldPrices.push({
                        id:Math.round(Math.random()*(999999-1)),
                        size:'Объем',
                        price:'Цена'
                    })
                    break;
                default:
                    break;
            }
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
    addProduct(id:number,name:string, shops){
        let new_id = 0;
        let curr_catalog = 0;
        let check = true;
        let prods;
        // let _All = new Array();
        let _All = new Array();
        console.log(shops)
        Array.isArray(shops) && shops.map((e)=>{
            console.log('it start');
            
            if(_All.length > 0)
                _All.push({
                    id:Math.round(Math.random()*(99999-1)),
                    status:true,
                    store:{
                        id: e.id,
                        image: e.image,
                        distance: e.distance,
                        location: e.location,
                        city: e.city,
                        street:e.street,
                        building:e.building,
                        flat: e.flat,
                        floor:e.floor,
                        unit:e.unit,
                        colse: e.colse,
                        cordinations: e.cordinations,
                        open: e.open,
                        status: e.status,
                        phone: e.phone
                    }
                })
            else
                _All[0] ={
                    id:Math.round(Math.random()*(99999-1)),
                    status:true,
                    store:{
                        id: e.id,
                        image: e.image,
                        distance: e.distance,
                        location: e.location,
                        city: e.city,
                        street:e.street,
                        building:e.building,
                        flat: e.flat,
                        floor:e.floor,
                        unit:e.unit,
                        colse: e.colse,
                        cordinations: e.cordinations,
                        open: e.open,
                        status: e.status,
                        phone: e.phone
                    }
                } 
        })
        console.log('_all',_All)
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
                        Catalog:{
                            id:Number(id),
                            name: self.Catalogs.find(e => e.id).name
                        },
                        Prices:[],
                        OldPrices: [],
                        tags:  [],
                        img: "https://res.cloudinary.com/dxjubrqnd/image/upload/q_auto:eco/v1655716687/pimstea/catalog_200622/Tropical_vibes_2_isswbe.jpg",
                        name: name,
                        status:_All,
                        additionalTopping: [],
                        cream: [],
                        milk:[],
                        temperature:  [],
                    }

                    self.Catalogs[curr_catalog].Products.push(a)
                } catch (error) {
                    console.log(error)
                }
                
                return {
                    id:new_id,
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
            id:new_id,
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
        GetCurrProduct(id:number,prod_id:number){
            try{
                let _All = self.Catalogs.find(e=>e.id == id).Products.find(p => p.id == prod_id);
                return _All;
            }catch(error){
                return {}
            }
        },
        ProductsList(id:number){
            try{
                let _All = Array().concat(self.Catalogs.find(e=>e.id == id).Products);
                return _All;
            }catch(error){
                return []
            }
        },
        getProductStatus(){
            let stat = self.Catalogs[2].Products[1].status
            let send = new Array<{
                status:boolean,
                store:any

            }>();
            stat.map((e)=>{
                send.push({
                    status:true,
                    store:e.store
                })
            })
            console.log(send)
            return send;
        },
        Catalogslist() {
            return self.Catalogs || [];
        },
        GetProdactProperty(id:number|string,prod_id:string|number,container:'toppings'|'cream'|'milk'|'tags'|'price'|'oldPrice'){
            switch (container) {
                case 'toppings':
                    try{
                        let _All = Array().concat( self.Catalogs.find(e =>e.id == id).Products.find(p=>p.id == prod_id).additionalTopping)
                        return _All;
                    }catch(error){
                        return []
                    }
                case 'cream':
                    try{
                        let _All = Array().concat( self.Catalogs.find(e =>e.id == id).Products.find(p=>p.id == prod_id).cream)
                        return _All;
                    }catch(error){
                        return []
                    }
                case 'milk':
                    try{
                        let _All = Array().concat( self.Catalogs.find(e =>e.id == id).Products.find(p=>p.id == prod_id).milk)
                        return _All;
                    }catch(error){
                        return []
                    }
                case 'tags':
                    try{
                        let _All = Array().concat( self.Catalogs.find(e =>e.id == id).Products.find(p=>p.id == prod_id).tags)
                        return _All;
                    }catch(error){
                        return []
                    }
                case 'price':
                    try{
                        let _All = Array().concat( self.Catalogs.find(e =>e.id == id).Products.find(p=>p.id == prod_id).Prices)
                        return _All;
                    }catch(error){
                        return []
                    }
                case 'oldPrice':
                    try{
                        let _All = Array().concat( self.Catalogs.find(e =>e.id == id).Products.find(p=>p.id == prod_id).OldPrices)
                        return _All;
                    }catch(error){
                        return []
                    }
                default:
                    break;
            }
        }
    }))

interface TypeCatalogs extends Instance<typeof Catalogs> { }
interface CatalogsType extends SnapshotOut<typeof Catalogs> { }
export { Catalogs };
export type { TypeCatalogs, CatalogsType };