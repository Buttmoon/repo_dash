import { flow, Instance, types , cast, isAlive } from 'mobx-state-tree';

const Kastil = types.model({
    name:types.string
}).actions((self)=>({
    setKastil(name:string){
        self.name = name;
        console.log(self.name);
        
    },
    flush(){
        isAlive(self) ? self.name = '' as any : null;
    }
})).views((self)=>({
    GetKostil(){
        return self.name
    }
}))


export {Kastil}