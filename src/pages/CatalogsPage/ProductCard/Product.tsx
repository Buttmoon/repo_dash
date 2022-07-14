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
    const saveBtnHandler = () => {
    
    }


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

    function onDelete(catalog_id,prod_id){
        store.catalogsStore.removeProduct(catalog_id,prod_id)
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
          <div className="management-items">
            <div className="management-row">
              <div className="name"> Наименование </div>
              <div className="input-field">
                <input
                  type="text"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                //   ref= {nameRef}
                //   onClick = { () => window.getSelection().removeAllRanges() ;  nameRef.current.focus() } 
                    
                //   onDoubleClick = { () =>nameRef.current.select()} 
                />
              </div>
              <div className="updated-at"> <span>П.ред. 12/12/22, 12:47.</span></div>
            </div>
            <div className="management-row">
              <div className="name"> Изображение </div>
              <div className="input-field">
                <input
                  type="text"
                  value={productImage}
                  onChange={(event) => setProductImage(event.target.value)}
                //   ref= {nameRef}
                //   onClick = { () => window.getSelection().removeAllRanges() ;  nameRef.current.focus() } 
                    
                //   onDoubleClick = { () =>nameRef.current.select()} 
                />
              </div>
              <div className="updated-at"> <span>П.ред. 12/12/22, 12:47.</span></div>
            </div>
            <div className="management-row">
              <div className="name"> Выбор Температуры </div>
              <div className="input-field">
               {
                 ( Array.isArray(temperature) && temperature.length > 1) ?
                   <input
                   type="checkbox"
                   checked
                   onChange={(e)=>{
                       e.target.checked ? setTemperature([{name:'Тёплый'},{name:'Холодный'}]) : setTemperature([])
                   }}
                 />
                 :
                 <input
                 type="checkbox"
                 
                 onChange={(e)=>{
                     e.target.checked ? setTemperature([{name:'Тёплый'},{name:'Холодный'}]) : setTemperature([])
                 }}
               />
               }
              </div>
              <div className="updated-at"> <span>П.ред. 12/12/22, 12:47.</span></div>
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

                            />
                            <input
                            type="text"
                            style={{
                                width:'40%',
                            }}
                            defaultValue={e.price}
                            placeholder='Цена'
                            />
                            {
                                toppings.length-1 == i ? 
                                <div
                               
                                    onClick={()=>{
                                        let res ={
                                            id:Math.round(Math.random()*(999999-1)),
                                            toppingName:'0',
                                            price:'0'
                                        };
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
                            <input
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
                            />
                                <div
                               
                                    onClick={()=>{
                                       
                                        store.catalogsStore.SetEmptyArryaProperty(catalog_id,product.id,'toppings')
                                        setMilk(store.catalogsStore.GetProdactProperty(catalog_id,product.id,'toppings'))
                                    }}
                                >
                                    <PlusIcon/>
                                </div> 
                            
                          </div>

                  }
                
              </div>
              <div className="updated-at"> <span>П.ред. 12/12/22, 12:47.</span></div>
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

                            />
                            <input
                            type="text"
                            style={{
                                width:'40%',
                            }}
                            defaultValue={e.price}
                            placeholder='Цена'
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
                            <input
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
                            />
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
              <div className="updated-at"> <span>П.ред. 12/12/22, 12:47.</span></div>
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
                            <input
                            type="text"
                            style={{
                                width:'40%',
                            }}
                            // defaultValue={e.toppingName}
                            placeholder='Наименование'

                            />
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
              <div className="updated-at"> <span>П.ред. 12/12/22, 12:47.</span></div>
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

                            />
                            <input
                            type="text"
                            style={{
                                width:'40%',
                            }}
                            defaultValue={e.size}
                            placeholder='Объем'
                            />
                            {
                                price.length-1 == i ? 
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
                            <input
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
                                       
                                        store.catalogsStore.SetEmptyArryaProperty(catalog_id,product.id,'price')
                                        setPrice(store.catalogsStore.GetProdactProperty(catalog_id,product.id,'price'))
                                    }}
                                >
                                    <PlusIcon/>
                                </div> 
                            
                          </div>

                  }
                
              </div>
              <div className="updated-at"> <span>П.ред. 12/12/22, 12:47.</span></div>
            </div>
            <div className="management-row">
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

                            />
                            <input
                            type="text"
                            style={{
                                width:'40%',
                            }}
                            defaultValue={e.size}
                            placeholder='Объем'
                            />
                            {
                                price.length-1 == i ? 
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
                            <input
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
              <div className="updated-at"> <span>П.ред. 12/12/22, 12:47.</span></div>
            </div>
            <div className="management-row">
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
                            <input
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
              <div className="updated-at"> <span>П.ред. 12/12/22, 12:47.</span></div>
            </div>

            {/* <div className="management-row">
              <div className="name"> Группа </div>
              <div className="input-field">
                <Select
                 // styles={customStyles}
                 // options={listCatalogs}
                  //defaultValue={ stat => stat.id === catalog_id}
                //   onChange={(category) => setCategoryId(category.value)}
                />
              </div>
              <div className="updated-at"> <span>П.ред. 12/12/22, 12:47.</span></div>
            </div> */}

            <div className="management-row" style={{
                marginLeft:'-53px'
            }}>
              <div className="name"> Статус </div>
              {
                  Array.isArray(product.status) && store.catalogsStore.GetCurrProduct(catalog_id,product?.id).status.map((e)=>(
                   
                    <ProductsCheckbox check={e.status} name={e.store.location}  id={product.Catalog.id} prod_id={product.id} store_id={e.id} />

                  )
                  )
              }
              <div className="input-field">
                {/* <Select
                 styles={customStyles}
                 options={statusList }
                 defaultValue={statusList.filter( stat => stat.value === status)}
                 onChange={(status) => setStatus(status.value)}
                /> */
                }
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="drag-product-card--additional-info">
        <div className="management-items">
          <div className="management-row">
            <div className="name"> Описание </div>
            <div className="input-field">
              <input
                type="text"
              //  value={description}
                onChange ={(event) => {}
                  //  setDescription(event.target.value)
                }
                //ref= { descriptionRef}
                onDoubleClick = { () => {}}
                   // descriptionRef.current.select() 
                
                onClick = { () => {
                    // window.getSelection().removeAllRanges() ; descriptionRef.current.focus() 
                    } }
              />
            </div>
            <div className="updated-at"> <span>П.ред. 12/12/22, 12:47.</span></div>
          </div>
          <div className="management-row">
            <div className="name"> Теги </div>
            <div className="input-field">
              <Select
                isMulti
                closeMenuOnSelect={false}
                styles={ customStyles}
                // options={store.tags.items.map( tag => ({ value : tag.id , label : tag.name }) )}
                // defaultValue = {  product.tags.map( tag => ({ value : tag.id , label : tag.name }) )  }
                placeholder="Теги..."
                onChange={(tags, actionMeta) =>{}
                //   setLocalTags( tags.map( tag => tag.value ) )
                }
              />
            </div>
            <div className="updated-at"> <span>П.ред. 12/12/22, 12:47.</span></div>
          </div>

          <div className="management-row management-row--price mt-10">
            <div className="name"> Цена </div>
            <div className="input-field mt-10">
              {/* <PriceField
                priceItems={priceItems}
                onChange={(priceItems) => setPriceItems( priceItems )}
                setActivePriceFieldModal={setActivePriceModal}
              />
              <AddPriceFieldModal
                active={activePriceModal}
                setActive={setActivePriceModal}
                onCreate={onPriceCreated}
              /> */}
            </div>
            <div className="create-price"> 
                
              <div className="updated-at"> <span>П.ред. 12/12/22, 12:47.</span></div>
              
              <div className="create-icon" onClick = { () => setActivePriceModal(true) } >
                   <img 
             // src={ /*plusCircle*/ } 
              alt="" /> </div>

            
            </div>
          </div>
        </div>
      </div>

      <div className="footer">
                <div className="annotation"> <span> *П.ред. - Последний раз редактировалось </span> </div>
      </div>
    </div>
    )
}
const DragProductCardContainer = styled.div``; 
const DragProductCardMainInfo = styled.div``;
const Image = styled.div``;
const ImgSrc = styled.img``;
const ChangeImageCursorPointer = styled.div``;
const Input = styled.input``;
const Body = styled.div``;
const ControlButtons = styled.div``;
const IconButtonDeleteCursorPointer = styled.div``;
const Icon = styled.div``;
const Image2 = styled.img``;
const Text =styled.div``;
const IconButtonSaveCursorPointer = styled.div``;
const Icon2 = styled.div``;
const Image3 = styled.img``;
const Text2 =styled.div``;
const ManagementItems = styled.div``;
const ManagementRow = styled.div``;
const Name = styled.div``;
const InputField = styled.div``;
const Text3 = styled.input``;
const DragProductCardAdditionalInfo = styled.div``;
const ManagmentRowManagmentRowPriceMt10 = styled.div``;
const InputFieldMt10 = styled.div``;
const CreatePrice = styled.div``;
const CreateIcon = styled.div``;
const Image4 = styled.img``;
const Footer = styled.div``;
const Annotation = styled.div``;

