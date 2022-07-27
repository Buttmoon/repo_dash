import { socketIO , adminReconnect,  endPoint } from './index'


export interface ResponseInterface{
    success : boolean,
    result ?: any,
    error ?: any
}

export type events = 'licence.activate'|'licence.check'|'machine.login'|'catalogs.list'|'store.list'|'banners.list'|'cards.list'| "catalogs.update"|'claims.list'|'catalogs.productstatus'|"catalogs.createproduct"|'catalogs.deleteproduct'| "user.getlist" | "cards.all" | "claims.all" | "inplace.list" |"inplace.update"|"catalogs.createcatalog"

export class BaseService{
    ssid : string;
    public type: "login"|"private";
    constructor(type: "login"|"private", ssid?:string){
        this.type  = type
        if(ssid)  this.ssid  = ssid
    }

    public emit<T>( event : events , data : any ) : Promise<T>
    {
        return new Promise((resolve, reject)=>{
            socketIO(this.type, this.ssid!).emit( 'call' , event  , data , (error , response : any) => {
                if(error)
                {
                    reject(error)
                }
                resolve(response)
            } )
        })
    }

    public on<T>( event : string  ) : Promise<T>
    {
        return new Promise( (resolve , reject) => {
            socketIO(this.type).on(event  , ( error , response : any ) => {
                if(error)
                {
                    reject(error)
                }

                resolve( response);
            })
        } )
    }
}