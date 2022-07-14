import { cast, Instance, isAlive, types } from "mobx-state-tree";
export const MachineModel = types.model({
    ssid:types.maybeNull(types.string),
    ismaster:types.optional(types.boolean, false)
}).actions((self)=>({
    setSsid(ssid:string){
        if(isAlive(self)) self.ssid = ssid;
    },
    setIsmaster(value:boolean){
        if(isAlive(self)) self.ismaster = value;
    }
}))
.views((self)=>({
    Vssid:()=>self.ssid
}))