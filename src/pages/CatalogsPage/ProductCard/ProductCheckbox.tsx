import './DragProductCard.css';

export const ProductsCheckbox = ({check,name}: any) =>{

    console.log('name',name)
    return(
        <div className='product-box-wrapper'>
            <span style={{
                fontSize:'10px',
                textAlign:'center'
            }}>{name}</span>
            {
            check ?  <input type='checkbox' className='stop-list' checked/> : <input  type='checkbox' className='stop-list'/>
           
            }
        </div>
    )
}