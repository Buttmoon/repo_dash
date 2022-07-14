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