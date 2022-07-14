import { FP } from "tools/fingerprint";
import { BaseService, events } from "./base.service";
import { socketIO } from './index';

export interface ILoginReponse
{
    success : boolean,
    result : { token : string },
    error ?: string
}


export class AuthService {
    private socket:BaseService = new BaseService("login");
    public login(otpcode : string)
    {
        return new Promise((resolve, reject)=>{
            FP().then((machineid)=>{
                if(machineid){
                    this.socket.emit("machine.login", {deviceid: machineid, otpcode}).then((res)=>{
                        resolve(res)
                    })
                    .catch((err)=>{
                      reject(err)
                    })
                } else {
                    reject(null)
                }
            })
        })
    }
   public activate(key : string, deviceid:string)
    {
        return new Promise((resolve, reject)=>{
            FP().then((machineid)=>{
                if(machineid){
                    this.socket.emit("licence.activate", {deviceid: machineid, key:key}).then((res)=>{
                        resolve(res)
                    })
                } else {
                    reject(null)
                }
            })
        })
    }
    public check(){
        return new Promise((resolve, reject)=>{
            FP().then((machineid)=>{
                if(machineid){
                    // console.log("machineid:",machineid);
                    this.socket.emit("licence.check", {deviceid: machineid}).then((res)=>{
                        resolve(res)
                    }).catch((err)=>{
                        reject(err);
                    })
                } else {
                    reject(null)
                }
            })
        })
    }
}