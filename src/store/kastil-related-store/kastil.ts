import { flow, Instance, types , cast, isAlive } from 'mobx-state-tree';

export const Kastil = types.model({
    name:types.string
}).actions((self)=>({
    setKastil(name:string){
        self.name = name;
    }
})).views((self)=>({
    GetKostil(){
        return self.name
    }
}))