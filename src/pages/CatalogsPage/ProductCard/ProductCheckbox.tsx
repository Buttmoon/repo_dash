import { usePersistentStore } from 'store';
import React,{useState} from 'react';
import './DragProductCard.css';
import { CatalogService } from 'services/catalogs.service';

export const ProductsCheckbox = ({check,name,id, prod_id,store_id}: any) =>{
    const { machine, hydrate } = usePersistentStore();
        const catalogsservice =  new CatalogService(machine.ssid);

        const SendUpdateStatus = (prod_id,store_id,status) =>{
            let answer;
            try {
                answer = catalogsservice.ProductStatusCahnge(prod_id,store_id,status)
                console.log('answer : '+answer)
            } catch (error) {
                console.log(error)
            }
        }
    let a : any;

    const store = usePersistentStore()
    const [checking,setChecking] = useState<boolean>(store.catalogsStore.GetStatus(id,prod_id,store_id))
    console.log(store_id,' : ', prod_id, ' : ' ,checking, ' : ' , check)
    return(
        <div className='product-box-wrapper'>
            <span style={{
                fontSize:'10px',
                textAlign:'center'
            }}>{name.split('1').join('')}</span>
            {
            checking ?  <input 
                type='checkbox' 
                className='stop-list' 
                checked 
                onChange={(e) =>{
                   a = store.catalogsStore.SetProductStatus(id,prod_id,store_id,store.catalogsStore.GetStatus(id,prod_id,store_id))
                    console.log('a',a)
                    setChecking(store.catalogsStore.GetStatus(id,prod_id,store_id))
                    
                    SendUpdateStatus(a.prod_id,a.store,a.status)
                    }
                }/> 
                : 
            <input  
                type='checkbox' 
                className='stop-list'
                onChange={(e)=>{
                    a = store.catalogsStore.SetProductStatus(id,prod_id,store_id,store.catalogsStore.GetStatus(id,prod_id,store_id))
                    
                    console.log('cheking ',a)

                    setChecking(store.catalogsStore.GetStatus(id,prod_id,store_id))
                }}
                />
           
            }
        </div>
    )
}