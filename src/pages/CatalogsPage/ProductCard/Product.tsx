import React,{useEffect, useRef,useState} from 'react';
import Select from 'react-select';
import styled from "@emotion/styled";
import { observer } from "mobx-react-lite";
import { usePersistentStore } from "store";
import './DragProductCard.css';
import { SocketAddress } from 'net';
import { Checkbox } from '@mui/material';
import { ProductsCheckbox } from './ProductCheckbox';
import { PlusIcon } from 'components/Icons/PlusIcon';
import { CatalogService } from 'services/catalogs.service';


const customStyles = {
    option(provided, state) {
      return {
        ...provided,
        color: '#3E3E3E',
        fontFamily: 'Roboto-Regular',
        fontWeight: 'bold',
        fontSize: '14px',
      };
    },
  
    control(provided, state) {
      return {
        ...provided,
        color: '#3E3E3E',
        fontFamily: 'Roboto-Regular',
        fontWeight: 'bold',
        fontSize: '14px',
        outline: 'none',
        border: '2px solid #e1e1e1',
        borderRadius: '5px',
        background: 'none',
        marginTop: '10px',
        padding : '0',
      };
    },
  
    multiValue(provided, state) {
      return {
        ...provided,
        borderRadius: '50px',
      };
    },
    multiValueRemove(provided, state) {
      return {
        ...provided,
        borderRadius: '0px 50px 50px 0px',
      };
    },
    multiValueLabel(provided, state) {
      return {
        ...provided,
        textTransform: 'uppercase',
        fontFamily: 'Roboto-Regular',
        fontWeight: 'bold',
      };
    },
  };


export const ProductWrapper = ({product,catalog_id}:any) => {
    const store = usePersistentStore();



    const [name, setName] = useState<string>(product.name);
    const [productImage , setProductImage ] = useState<string>(product.img);
    const [tags,setTags] = useState<any>(product.tags)
    const [cream,setCream] = useState<any>(product.cream)
    const [temperature,setTemperature] =useState<any>(product.temperature)
    const [toppings,setToppings] = useState<any>(product.additionalTopping)
    const [milk,setMilk] = useState<any>(product.milk)
    const [price,setPrice]=useState<any>(product.Prices)
    const [oldPrice,setOldPrice]=useState<any>(product.OldPrices)
    // const [url,setUrl]= useState<string>(product.img)
    const [localTags, setLocalTags] = useState<number[]>();
    const [activePriceModal, setActivePriceModal] = useState<boolean>(false);
    
    const [priceItems, setPriceItems] = useState<any>();
    const randomId = () => Math.floor( Math.random() * 1000 )
    const [listCatalogs,setListCatalogs] = useState( store.catalogsStore.GetCatalogsIdName)

    const { machine, hydrate } = usePersistentStore();
    const catalogservise = new CatalogService(machine.ssid)

    const saveBtnHandler = async () => {
        let _product = store.catalogsStore.GetCurrProduct(catalog_id,product.id)
        console.log(_product)
        let _answer;
    
        // console.log(JSON.stringify(_product.temperature))
        _answer =await catalogservise.update(
                _product.id,
                {
                name: _product.name,
                cream: JSON.stringify(_product.cream),  // default:"[]"
                milk: JSON.stringify(_product.milk), // default:"[]"
                temperature: JSON.stringify(_product.temperature), // default:"[{\"name\":\"Тёплый\"},{\"name\":\"Холодный\"}]"
                img: _product.img,
                Prices: _product.Prices,
                OldPrices:_product.OldPrices ,
                tags: _product.tags,
                additionalTopping: _product.additionalTopping,
                status:_product.status
                }
        )
        console.log('')
        console.log('')
        console.log('')
        console.log('answer : '+_answer)
    }
    async function  onDelete(catalog_id,prod_id){

        console.log(prod_id)
        let _product  = await catalogservise.deleteProduct(prod_id)

        store.catalogsStore.removeProduct(catalog_id,prod_id)
        console.log('delete : ', _product)
    }
    const statusList = [
        { value: true, label: 'Активный' },
        { value: false, label: 'Неактивный' },
      ]
    const [status, setStatus] = useState<any>();
    useEffect(()=>{
       
    },[])
    return(
        <div className="drag-product-card--container" >
      <div className="drag-product-card--main-info">
        <div className="image">
          <img 
                src={ productImage } 
                // ref = { productImageRef }
                 alt="" />
          <div className="change-image cursor-pointer" 
            style = {{

                position : 'relative',
                top : '-183px',
                left : '10px',

                width : '30px',
                height : '30px'

            }}>
            {/* <ImageChangeIcon  onClick = { () => imageInputRef.current.click() }/> */}
            <input 
                type="file" 
                accept = "image/*" 
                // ref={imageInputRef}
                style={{display : 'none'}} 
                // onChange ={  changeProductImage }
                 />
          </div>
          
          
        </div>
        <div className="body">
          {
            store.KastilStore.name == 'Администратор' ? 
            <div className="control-buttons">
            <div className="icon-button delete cursor-pointer" onClick={() => { console.log('delete-product') ; onDelete(catalog_id,product.id) }}>
              <div className="icon">
                <img 
                // src={deleteIcon}
                alt="" />
              </div>
              <div className="text"> Удалить </div>
            </div>
            <div 
                className="icon-button save cursor-pointer" 
                onClick = {saveBtnHandler}
            >
              <div className="icon">
                <img 
                // src={saveIcon}
                alt="" 
                />
              </div>
              <div className="text"> Сохранить </div>
            </div>
          </div>
          :
          <></>
          }
          <div className="management-items">
            <div className="management-row">
              <div className="name"> Наименование </div>
              <div className="input-field">
                {
                    store.KastilStore.name != "Администратор" ?
                    <input
                        type="text"
                        disabled
                        value={name}
                        onChange={(event) => {
                            setName(event.target.value)
                            store.catalogsStore.UpdateProduct(catalog_id,product.id,'name',event.target.value)
                            }}
                        //   ref= {nameRef}
                        //   onClick = { () => window.getSelection().removeAllRanges() ;  nameRef.current.focus() } 
                            
                        //   onDoubleClick = { () =>nameRef.current.select()} 
                    />
                    :
                    <input
                        type="text"
                        value={name}
                        onChange={(event) => {
                            setName(event.target.value)
                            store.catalogsStore.UpdateProduct(catalog_id,product.id,'name',event.target.value)
                            }}
                        //   ref= {nameRef}
                        //   onClick = { () => window.getSelection().removeAllRanges() ;  nameRef.current.focus() } 
                            
                        //   onDoubleClick = { () =>nameRef.current.select()} 
                    />
                }
                
              </div>
            </div>
            {
                store.KastilStore.name == 'Администратор' ?
                <><div className="management-row">
                <div className="name"> Изображение </div>
                <div className="input-field">
                  <input
                    type="text"
                    value={productImage}
                    onChange={(event) => {
                        setProductImage(event.target.value)
                        store.catalogsStore.UpdateProduct(catalog_id,product.id,'img',event.target.value)
                      }}
                  //   ref= {nameRef}
                  //   onClick = { () => window.getSelection().removeAllRanges() ;  nameRef.current.focus() } 
                      
                  //   onDoubleClick = { () =>nameRef.current.select()} 
                  />
                </div>
              </div>
              <div className="management-row">
                <div className="name"> Выбор Температуры </div>
                <div className="input-field">
                 {
                   ( Array.isArray(temperature) && temperature.length > 1) ?
                     <input
                     type="checkbox"
                     checked
                     style={{ height: '25px'}}
                     onChange={(e)=>{
                         e.target.checked ? setTemperature([{name:'Тёплый'},{name:'Холодный'}]) : setTemperature([])
                        store.catalogsStore.UpdateProduct(catalog_id,product.id,'temperature', e.target.checked ? [{name:'Тёплый'},{name:'Холодный'}] : [])
                         
                     }}
                   />
                   :
                   <input
                   type="checkbox"
                   style={{ height: '25px'}}
                   onChange={(e)=>{
                       e.target.checked ? setTemperature([{name:'Тёплый'},{name:'Холодный'}]) : setTemperature([])
                       store.catalogsStore.UpdateProduct(catalog_id,product.id,'temperature', e.target.checked ? [{name:'Тёплый'},{name:'Холодный'}] : [])
  
                   }}
                 />
                 }
                </div>
              </div>
              
              <div className="management-row">
                <div className="name"> Топинги </div>
                <div className="input-field">
                    {
                         Array.isArray(toppings) && toppings.length > 0 ?
                        toppings.map((e,i)=>(
                            <div
                            style={{
                                display:'flex',
                                alignItems:'center'
                            }}
                            >
                              <input
                              type="text"
                              style={{
                                  width:'40%',
                              }}
                              defaultValue={e.toppingName}
                              placeholder='Наименование'
                              onChange={(s)=>{
                                  store.catalogsStore.UpdateProduct(catalog_id,product.id,'toppings',{
                                      id:e.id,
                                      name:s.target.value,
                                      type:'name'
                                  })
  
                              }}
                              />
                              <input
                              type="text"
                              style={{
                                  width:'40%',
                              }}
                              defaultValue={e.price}
                              placeholder='Цена'
                              onChange={(s)=>{
                                  store.catalogsStore.UpdateProduct(catalog_id,product.id,'toppings',{
                                      id:e.id,
                                      name:s.target.value,
                                      type:'price'
                                  })
  
                              }}
                              />
                              {
                                  toppings.length-1 == i ? 
                                  <div
                                      onClick={()=>{
                                          store.catalogsStore.SetEmptyArryaProperty(catalog_id,product.id,'toppings')
                                          setToppings(store.catalogsStore.GetProdactProperty(catalog_id,product.id,'toppings'))
                                      }}
                                  >
                                      <PlusIcon/>
                                  </div> : <div style={{transform:'rotate(45deg)'}}><PlusIcon/></div>
                              }
                            </div>
                        )) :
                        <div
                            style={{
                                display:'flex',
                                alignItems:'center'
                            }}
                            >
                              {/* <input
                              type="text"
                              style={{
                                  width:'40%',
                              }}
                              // defaultValue={e.toppingName}
                              placeholder='Наименование'
  
                              />
                              <input
                              type="text"
                              style={{
                                  width:'40%',
                              }}
                              // defaultValue={e.price}
                              placeholder='Цена'
                              /> */}
                                  <div
                                 
                                      onClick={()=>{
                                          store.catalogsStore.SetEmptyArryaProperty(catalog_id,product.id,'toppings')
                                          setToppings(store.catalogsStore.GetProdactProperty(catalog_id,product.id,'toppings'))
                                      }}
                                  >
                                      <PlusIcon/>
                                  </div> 
                              
                            </div>
  
                    }
                  
                </div>
              </div>
              <div className="management-row">
                <div className="name"> Обязательное молоко </div>
                <div className="input-field">
                    { 
                      Array.isArray(milk) && milk.length > 0 ?
                         milk.map((e,i)=>(
                            <div
                            style={{
                                display:'flex',
                                alignItems:'center'
                            }}
                            >
                              <input
                              type="text"
                              style={{
                                  width:'40%',
                              }}
                              defaultValue={e.toppingName}
                              placeholder='Наименование'
                              onChange={(s)=>{
                                  console.log(s.target.value, e.toppingName)
                                  store.catalogsStore.UpdateProduct(catalog_id,product.id,'milk',{
                                      old:e.toppingName,
                                      name:s.target.value,
                                      type:'name'
                                  })
  
                              }}
                              />
                              <input
                              type="text"
                              style={{
                                  width:'40%',
                              }}
                              defaultValue={e.price}
                              placeholder='Цена'
                              onChange={(s)=>{
                                  store.catalogsStore.UpdateProduct(catalog_id,product.id,'milk',{
                                      old:e.price,
                                      name:s.target.value,
                                      type:'price'
                                  })
  
                              }}
                              />
                              {
                                  milk.length-1 == i ? 
                                  <div
                                 
                                      onClick={()=>{
                                         
                                          store.catalogsStore.SetEmptyArryaProperty(catalog_id,product.id,'milk')
                                          setMilk(store.catalogsStore.GetProdactProperty(catalog_id,product.id,'milk'))
                                      }}
                                  >
                                      <PlusIcon/>
                                  </div> : <div style={{transform:'rotate(45deg)'}}><PlusIcon/></div>
                              }
                            </div>
                        )) :
                        <div
                            style={{
                                display:'flex',
                                alignItems:'center'
                            }}
                            >
                              {/* <input
                              type="text"
                              style={{
                                  width:'40%',
                              }}
                              // defaultValue={e.toppingName}
                              placeholder='Наименование'
  
                              />
                              <input
                              type="text"
                              style={{
                                  width:'40%',
                              }}
                              // defaultValue={e.price}
                              placeholder='Цена'
                              /> */}
                                  <div
                                 
                                      onClick={()=>{
                                         
                                          store.catalogsStore.SetEmptyArryaProperty(catalog_id,product.id,'milk')
                                          setMilk(store.catalogsStore.GetProdactProperty(catalog_id,product.id,'milk'))
                                      }}
                                  >
                                      <PlusIcon/>
                                  </div> 
                              
                            </div>
  
                    }
                  
                </div>
              </div>
              <div className="management-row">
                <div className="name"> Обязательный крем </div>
                <div className="input-field">
                    { 
                      Array.isArray(cream) && cream.length > 0 ?
                         cream.map((e,i)=>(
                            <div
                            style={{
                                display:'flex',
                                alignItems:'center'
                            }}
                            >
                              <input
                              type="text"
                              style={{
                                  width:'40%',
                              }}
                              defaultValue={e.name}
                              placeholder='Наименование'
                              onChange={(s)=>{
                                  store.catalogsStore.UpdateProduct(catalog_id,product.id,'cream',{
                                      old:e.name,
                                      name:s.target.value,
                                  })
                              }}
                              />
                              {
                                  cream.length-1 == i ? 
                                  <div
                                 
                                      onClick={()=>{
                                         
                                          store.catalogsStore.SetEmptyArryaProperty(catalog_id,product.id,'cream')
                                          setCream(store.catalogsStore.GetProdactProperty(catalog_id,product.id,'cream'))
                                      }}
                                  >
                                     <PlusIcon/>
                                  </div> :  <div style={{transform:'rotate(45deg)'}}><PlusIcon/></div>
                              }
                            </div>
                        )) :
                        <div
                            style={{
                                display:'flex',
                                alignItems:'center'
                            }}
                            >
                              {/* <input
                              type="text"
                              style={{
                                  width:'40%',
                              }}
                              // defaultValue={e.toppingName}
                              placeholder='Наименование'
  
                              /> */}
                                  <div
                                 
                                      onClick={()=>{
                                         
                                          store.catalogsStore.SetEmptyArryaProperty(catalog_id,product.id,'cream')
                                          setCream(store.catalogsStore.GetProdactProperty(catalog_id,product.id,'cream'))
                                      }}
                                  >
                                      <PlusIcon/>
                                  </div> 
                              
                            </div>
  
                    }
                  
                </div>
              </div>
              <div className="management-row">
                <div className="name"> Актуальная Цена </div>
                <div className="input-field">
                    { 
                      Array.isArray(price) && price.length > 0 ?
                         price.map((e,i)=>(
                            <div
                            style={{
                                display:'flex',
                                alignItems:'center'
                            }}
                            >
                              <input
                              type="text"
                              style={{
                                  width:'40%',
                              }}
                              defaultValue={e.price}
                              placeholder='Цена'
                              onChange={(s)=>{
                                  // console.log(s.target.value , e.id)
                                  store.catalogsStore.UpdateProduct(catalog_id,product.id,'price',{
                                      id:e.id,
                                      name:s.target.value,
                                      type:'price'
                                  })
  
                              }}
                              />
                              <input
                              type="text"
                              style={{
                                  width:'40%',
                              }}
                              defaultValue={e.size}
                              placeholder='Объем'
                              onChange={(s)=>{
                                  store.catalogsStore.UpdateProduct(catalog_id,product.id,'price',{
                                      id:e.id,
                                      name:s.target.value,
                                      type:'size'
                                  })
  
                              }}
                              />
                              {
                                  price.length-1 == i && price.length <= 2 ? 
                                  <div
                                 
                                      onClick={()=>{
                                          store.catalogsStore.SetEmptyArryaProperty(catalog_id,product.id,'price')
                                          setPrice(store.catalogsStore.GetProdactProperty(catalog_id,product.id,'price'))
                                      }}
                                  >
                                      <PlusIcon/>
                                  </div> : <div style={{transform:'rotate(45deg)'}}><PlusIcon/></div>
                              }
                            </div>
                        )) :
                        <div
                            style={{
                                display:'flex',
                                alignItems:'center'
                            }}
                            >
                              {/* <input
                              type="text"
                              style={{
                                  width:'40%',
                              }}
                              // defaultValue={e.toppingName}
                              placeholder='Цена'
  
                              />
                              <input
                              type="text"
                              style={{
                                  width:'40%',
                              }}
                              // defaultValue={e.price}
                              placeholder='Объем'
                              /> */}
                                  <div
                                 
                                      onClick={()=>{
                                         
                                          store.catalogsStore.SetEmptyArryaProperty(catalog_id,product.id,'price')
                                          setPrice(store.catalogsStore.GetProdactProperty(catalog_id,product.id,'price'))
                                      }}
                                  >
                                      <PlusIcon/>
                                  </div> 
                              
                            </div>
  
                    }
                  
                </div>
              </div>
              {/* <div className="management-row">
                <div className="name"> Старая Цена </div>
                <div className="input-field">
                    { 
                      Array.isArray(oldPrice) && oldPrice.length > 0 ?
                      oldPrice.map((e,i)=>(
                            <div
                            style={{
                                display:'flex',
                                alignItems:'center'
                            }}
                            >
                              <input
                              type="text"
                              style={{
                                  width:'40%',
                              }}
                              defaultValue={e.price}
                              placeholder='Цена'
                              onChange={(s)=>{
                                  store.catalogsStore.UpdateProduct(catalog_id,product.id,'oldPrice',{
                                      id:e.id,
                                      name:s.target.value,
                                      type:'price'
                                  })
  
                              }}
                              />
                              <input
                              type="text"
                              style={{
                                  width:'40%',
                              }}
                              defaultValue={e.size}
                              placeholder='Объем'
                              onChange={(s)=>{
                                  store.catalogsStore.UpdateProduct(catalog_id,product.id,'oldPrice',{
                                      id:e.id,
                                      name:s.target.value,
                                      type:'size'
                                  })
  
                              }}
                              />
                              {
                                  price.length-1 == i && price.length <= 2? 
                                  <div
                                 
                                      onClick={()=>{
                                          store.catalogsStore.SetEmptyArryaProperty(catalog_id,product.id,'oldPrice')
                                          setOldPrice(store.catalogsStore.GetProdactProperty(catalog_id,product.id,'oldPrice'))
                                      }}
                                  >
                                      <PlusIcon/>
                                  </div> : <div style={{transform:'rotate(45deg)'}}><PlusIcon/></div>
                              }
                            </div>
                        )) :
                        <div
                            style={{
                                display:'flex',
                                alignItems:'center'
                            }}
                            >
                              {/* <input
                              type="text"
                              style={{
                                  width:'40%',
                              }}
                              // defaultValue={e.toppingName}
                              placeholder='Цена'
  
                              />
                              <input
                              type="text"
                              style={{
                                  width:'40%',
                              }}
                              // defaultValue={e.price}
                              placeholder='Объем'
                              /> 
                                  <div
                                 
                                      onClick={()=>{
                                         
                                          store.catalogsStore.SetEmptyArryaProperty(catalog_id,product.id,'oldPrice')
                                          setOldPrice(store.catalogsStore.GetProdactProperty(catalog_id,product.id,'oldPrice'))
                                      }}
                                  >
                                      <PlusIcon/>
                                  </div> 
                              
                            </div>
  
                    }
                  
                </div>
              </div> */}
              {/* <div className="management-row">
                <div className="name">Теги</div>
                <div className="input-field">
                    { 
                      Array.isArray(tags) && tags.length > 0 ?
                         tags.map((e,i)=>(
                            <div
                            style={{
                                display:'flex',
                                alignItems:'center'
                            }}
                            >
                              <input
                              type="text"
                              style={{
                                  width:'40%',
                              }}
                              defaultValue={e}
                              placeholder='Наименование'
                              onChange={(s)=>{
                                  store.catalogsStore.UpdateProduct(catalog_id,product.id,'tags',{
                                      id:i,
                                      name:s.target.value,
                                  })
  
                              }}
                              />
                              {
                                  tags.length-1 == i ? 
                                  <div
                                 
                                      onClick={()=>{
                                         
                                          store.catalogsStore.SetEmptyArryaProperty(catalog_id,product.id,'tags')
                                          setTags(store.catalogsStore.GetProdactProperty(catalog_id,product.id,'tags'))
                                      }}
                                  >
                                     <PlusIcon/>
                                  </div> :  <div style={{transform:'rotate(45deg)'}}><PlusIcon/></div>
                              }
                            </div>
                        )) :
                        <div
                            style={{
                                display:'flex',
                                alignItems:'center'
                            }}
                            >
                              {/* <input
                              type="text"
                              style={{
                                  width:'40%',
                              }}
                              // defaultValue={e.toppingName}
                              placeholder='Наименование'
  
                              /> 
                                  <div
                                 
                                      onClick={()=>{
                                         
                                          store.catalogsStore.SetEmptyArryaProperty(catalog_id,product.id,'tags')
                                          setTags(store.catalogsStore.GetProdactProperty(catalog_id,product.id,'tags'))
                                      }}
                                  >
                                      <PlusIcon/>
                                  </div> 
                              
                            </div>
  
                    }
                  
                </div>
              </div> */}</>
              :
              <></>
            }
            <div className="management-row" style={{
                marginLeft:'-53px'
            }}>
              <div className="name"> Статус </div>
              {
                  Array.isArray(product.status) && store.catalogsStore.GetCurrProduct(catalog_id,product?.id).status.map((e)=>(
                   store.KastilStore.name == e.store.location ?
                    <ProductsCheckbox check={e.status} name={e.store.location}  id={product.Catalog.id} prod_id={product.id} store_id={e.id} />
                    :
                    store.KastilStore.name == 'Администратор' ?
                    <ProductsCheckbox check={e.status} name={e.store.location}  id={product.Catalog.id} prod_id={product.id} store_id={e.id} />
                    :
                    <></>

                  )
                  )
              }
              
            </div>
          </div>
        </div>
      </div>

      <div className="footer">
      </div>
    </div>
    )
}
