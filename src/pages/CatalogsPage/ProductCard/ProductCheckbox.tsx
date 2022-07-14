import './DragProductCard.css';

export const ProductsCheckbox = ({check,name}: any) =>{

    console.log('name',name)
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
                onChange={(e) =>{console.log(e)}}/> 
                : 
            <input  
                type='checkbox' 
                className='stop-list'
                onChange={(e)=>{
                    console.log(e)
                }}
                />
           
            }
        </div>
    )
}