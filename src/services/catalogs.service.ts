import { FP } from "tools/fingerprint";
import { BaseService, events } from "./base.service";
import { socketIO } from './index';

export class CatalogService {
    socket:BaseService = new BaseService("login");
    private:BaseService;
    ssid: string;

    constructor(ssid:string){
        this.ssid = ssid;
        this.private = new BaseService("private", this.ssid);
    }
    public  async list(){
        return new Promise((resolve, reject)=>{
                console.log("ok");
                this.private.emit("catalogs.list", {}).then((res)=>{
                        resolve(res)
                 })
        })
    }

    public  update( product_id:number|string, payload: any){
        return new Promise((resolve,reject)=>{
            this.private.emit("catalogs.update", { product_id,payload }).then((res)=>{
                console.log(' ')
                console.log(' ')
                console.log('res',res)
                resolve(res)
            })
        })
    }
    public  createProduct( catalog_id:string|number,stores_ids:any, payload: any){
        return new Promise((resolve,reject)=>{
            this.private.emit("catalogs.createproduct", {catalog_id, stores_ids,payload }).then((res)=>{
                console.log(' ')
                console.log(' ')
                console.log('create: ' , res)
                resolve(res)
            })
        })
    }

    public  deleteProduct(product_id:number|string){
        return new Promise((resolve,reject)=>{
            this.private.emit("catalogs.deleteproduct", {product_id}).then((res)=>{
                console.log(' ', product_id)
                console.log('res',res)
                resolve(res)
            })
        })
    }
    public  createCatalog(name:string){
        return new Promise((resolve,reject)=>{
            this.private.emit("catalogs.createcatalog", {payload:{
                name:name
            }}).then((res)=>{
                // console.log(' ', product_id)
                console.log('res',res)
                resolve(res)
            })
        })
    }
    public ProductStatusCahnge(product_id:string|number,store_id:string|number,status:boolean){
        return new Promise((resolve,reject)=>{
            this.private.emit("catalogs.productstatus", {
                product_id:product_id,
                store_id:store_id,
                status:status
            }).then((res)=>{
                console.log('res',res)
                resolve(res)
            })
        })
    }
}

export class StoresService {
    socket:BaseService = new BaseService("login");
    private:BaseService;
    ssid: string;
    constructor(ssid:string){
    this.ssid = ssid;
    this.private = new BaseService("private", this.ssid);
    }
    public  async list(){
        return new Promise((resolve, reject)=>{
                console.log("ok");
                this.private.emit("store.list", {}).then((res)=>{
                        resolve(res)
                 }).catch((err) =>{
                     console.log(err)
                 })
        })
    }
}

export class BannersService {
    socket:BaseService = new BaseService("login");
    private:BaseService;
    ssid: string;
    constructor(ssid:string){
    this.ssid = ssid;
    this.private = new BaseService("private", this.ssid);
    }
    public  async list(){
        return new Promise((resolve, reject)=>{
                console.log("ok");
                this.private.emit("banners.list", {}).then((res)=>{
                        resolve(res)
                 }).catch((err) =>{
                     console.log(err)
                 })
        })
    }
}

export class CardsService {
    socket:BaseService = new BaseService("login");
    private:BaseService;
    ssid: string;
    constructor(ssid:string){
    this.ssid = ssid;
    this.private = new BaseService("private", this.ssid);
    }
    public  async list(){
        return new Promise((resolve, reject)=>{
                console.log("ok");
                this.private.emit("cards.list", {}).then((res)=>{
                        resolve(res)
                 }).catch((err) =>{
                     console.log(err)
                 })
        })
    }
}


interface IOrder{
    data : string
}
interface IOrderList {
    data : string
}

export class OrderService {
    socket:BaseService = new BaseService("login");
    private:BaseService;
    ssid: string;
    constructor(ssid:string){
    this.ssid = ssid;
    this.private = new BaseService("private", this.ssid);
    }
    public  async list() : Promise<IOrder[]>{
        return new Promise((resolve, reject)=>{
                this.private.emit("claims.list", {}).then((res : IOrder[])=>{
                        resolve(res)
                 }).catch((err) =>{
                     console.log(err)
                 })
        })
    }
    public async all(){
        return new Promise( ( resolve , reject ) => {
            this.private.emit("claims.all" , {})
            .then( resolve )
            .catch( reject )
        } )
    }
}

export class InplaceService {
    socket:BaseService = new BaseService("login");
    private:BaseService;
    ssid: string;
    constructor(ssid:string){
    this.ssid = ssid;
    this.private = new BaseService("private", this.ssid);
    }
    public  async list() : Promise<any>{
        return new Promise((resolve, reject)=>{
                this.private.emit("inplace.list", {}).then((res : any)=>{
                        console.log('inplace',res)
                        resolve(res)
                 }).catch((err) =>{
                     console.log(err)
                 })
        })
    }
    public  async update(uuid:string,data:any|null,status:string) : Promise<any>{
        let payload ;
        if(data == null)
            payload = {
                data:data,
                status:status
            }
        else
            payload ={
                status:status
            }
        return new Promise((resolve, reject)=>{
                this.private.emit("inplace.update", {uuid,payload}).then((res : any)=>{
                        console.log('inplace update',res)
                        console.log('inplace update',res)
                        console.log('-----')
                        console.log('-----')
                        console.log('-----')
                        console.log('-----')
                        console.log('-----')
                        console.log('inplace update',res)
                        console.log('-----')
                        console.log('-----')
                        console.log('-----')
                        console.log('-----')
                        console.log('-----')

                        resolve(res)
                 }).catch((err) =>{
                     console.log(err)
                 })
        })
    }
}