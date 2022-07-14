import { usePersistentStore } from 'store';
import React from 'react';
import './DragProductCard.css';

export const ProductsCheckbox = ({check,name,id, prod_id,store_id}: any) =>{

    const store = usePersistentStore()

    console.log('name',name,id, prod_id,check)

    return(
        <div className='product-box-wrapper'>
            <span style={{
                fontSize:'10px',
                textAlign:'center'
            }}>{name.split('1').join('')}</span>
            {
            check ?  <input 
                type='checkbox' 
                className='stop-list' 
                checked 
                onClick={(e) =>{
                    
                    // store.catalogsStore.SetProductStatus(id,prod_id,check)
                    store.catalogsStore.SetProductStatus(id,prod_id,store_id,check)
                    console.log(e)}
                }/> 
                : 
            <input  
                type='checkbox' 
                className='stop-list'
                onClick={(e)=>{
                    store.catalogsStore.SetProductStatus(id,prod_id,store_id,check)
                    console.log(e)
                }}
                />
           
            }
        </div>
    )
}