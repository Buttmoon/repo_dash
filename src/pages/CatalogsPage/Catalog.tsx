import React, { useEffect, useState } from "react";
import { observer } from "mobx-react-lite";
import styled from "@emotion/styled";
import ScrollContainer from 'react-indiana-drag-scroll';
import { useTranslation } from "react-i18next";
import { Link, useParams } from "react-router-dom";
import catalogs from "./dummy";
import { useTheme } from "theme";
import { usePersistentStore } from 'store';
import { ProductWrapper } from "./ProductCard/Product";




export const CatalogPage = observer(({ match, location, history, ...props }: any) => {
    const { t, i18n } = useTranslation();
    const { id } = useParams<any>();
    const colors = useTheme()
    const [showProduct, setShowProduct] = useState(false);
    const [selected, setSetected] = useState({} as any);
    const [catlog, setCatalog] = useState({
        name:"Pims",
        products:[] as any
    })
    const {catalogsStore} = usePersistentStore()

    const [addTitle,setAddTitle] = useState(''); 

    const [addTopings, setAddTopings] = useState([{
        id:0,
        toppingName: '',
        price: ''
    }])

    const [addCream, setAddCream] = useState([{
        name:''
    }]);

    const [addMilk, setAddMilk]=useState([{
        toppingName: '',
        price: ''
    }]);

    const [addTemperature,setAddTemperature] = useState([{
        name:''
    }]);
    catalogsStore.ProductsList(id).map((e,i)=>{
        console.log(i,' : ', e.name)
    })
    useEffect(()=>{
        Array.isArray(catalogsStore.ProductsList(id)) && setShowProduct(true)

    },[])
    // console.log('addTemperature',addTemperature)
    return (
        <>
            <ProductsPageWrapper className="fixBorders">
                <HeaderCatalog >
                    <HeaderTitle >
                        { t("catalog")+catlog?.name}
                    </HeaderTitle>
                </HeaderCatalog>
                <Scroller>
                    <AddCardProduct>
                        <AddCardText>
                            Добавить Напиток
                        </AddCardText>
                        <AddContainer>
                            <InputCardTitle 
                            placeholder="Название Напитка"
                            type={'text'} 
                            onChange={(e)=>{
                                 setAddTitle(e.target.value)
                                
                            }}
                            />
                        </AddContainer>
                        <AddContainer>
                            <InputCardTitle 
                            placeholder="Актуальная Цена"
                            type={'text'} 
                            onChange={(e)=>{
                                //  setAddTitle(e.target.value)
                                
                            }}
                            />
                             <InputCardTitle 
                            placeholder="Старая Цена"
                            type={'text'} 
                            onChange={(e)=>{
                                //  setAddTitle(e.target.value)
                                
                            }}
                            />
                        </AddContainer>
                        <AddContainer>
                            <InputCardTitle 
                            placeholder="Теги"
                            type={'text'} 
                            onChange={(e)=>{
                                //  setAddTitle(e.target.value)
                                
                            }}
                            />
                        </AddContainer>
                        <AddContainer>
                            <InputCardTitle 
                            placeholder="Температура"
                            type={'text'} 
                            onChange={(e)=>{
                                //  setAddTitle(e.target.value)
                                
                            }}
                            onClick = {
                                ()=>{
                                    let a = addTemperature;
                                    a.push({
                                        name:'1'
                                    })
                                    setAddTemperature(a);
                                }
                            }
                            />
                            <InputCardTitle 
                            placeholder="Температура"
                            type={'text'} 
                            onChange={(e)=>{
                                //  setAddTitle(e.target.value)
                                
                            }}
                            />
                        </AddContainer>
                        <AddContainer>
                            <InputCardTitle 
                            placeholder="Обязательное молоко"
                            type={'text'} 
                            onChange={(e)=>{
                                //  setAddTitle(e.target.value)
                                
                            }}
                            />
                            <InputCardTitle 
                            placeholder="Обязательное молоко"
                            type={'text'} 
                            onChange={(e)=>{
                                //  setAddTitle(e.target.value)
                                
                            }}
                            />
                        </AddContainer>
                        <AddContainer>
                            <InputCardTitle 
                            placeholder="Обязательный крем"
                            type={'text'} 
                            onChange={(e)=>{
                                //  setAddTitle(e.target.value)
                                
                            }}
                            />
                            <InputCardTitle 
                            placeholder="Обязательный крем"
                            type={'text'} 
                            onChange={(e)=>{
                                //  setAddTitle(e.target.value)
                                
                            }}
                            />
                        </AddContainer>
                        <AddContainer>
                            <InputCardTitle 
                            placeholder="Топинги"
                            type={'text'} 
                            onChange={(e)=>{
                                //  setAddTitle(e.target.value)
                                
                            }}
                            />
                            <InputCardTitle 
                            placeholder="Топинги"
                            type={'text'} 
                            onChange={(e)=>{
                                //  setAddTitle(e.target.value)
                                
                            }}
                            />
                        </AddContainer>
                        <AddContainer>
                        <InputCardTitle 
                            placeholder="Статус"
                            type={'text'} 
                            onChange={(e)=>{
                                //  setAddTitle(e.target.value)
                                
                            }}
                            />
                            <AddButton onClick={()=>{
                              let a = catalogsStore.addProduct(id,addTitle)
                                        // setModalError({
                                        //     error: a.error,
                                        //     msg:a.msg
                                        // })
                                    
                            }}>
                                Добавить
                            </AddButton>
                        </AddContainer>
                    </AddCardProduct>
                    {
                        showProduct ? 
// Array.isArray(catalogsStore.ProductsList(id)) && 
                            catalogsStore.ProductsList(id)?.map(p => (
                                <DragProductCardRowContainer>
                                    <ProductWrapper product={p} catalog_id={id} />
                                </DragProductCardRowContainer>
                            )) 
                        :
                            <></>
                    }
                </Scroller>
            </ProductsPageWrapper>

        </>
    )
})
const DragProductCardRowContainer = styled.div`
    display: flex;
    align-items: flex-start;
    padding: 30px;
    width:auto;
    justify-content: space-between;
    margin-top:30px;s
`;
const SelectCardTitle= styled.select`
    width:45%;
    height: 30px;
    position:'absolute';
    top:0px;
    left:10px;
`;
const InputCardTitle= styled.input`
    width:45%;
    height: 30px;
    position:'absolute';
    top:0px;
    left:10px;
`;
const AddContainer = styled.div`
    max-height:40px;
    display: flex;
    justify-content:space-between;
    align-items:center;
    width: 100%;
`;
const AddButton = styled.button`
    postion:relative;
    right: 2%;
    width: 45%;
    height: 30px;
`;
const ProductsPageWrapper = styled.div`
    background-color: #13202F;
    width: 100%;
    height: 100%;
`;
const Scroller = styled.div`
    margin-top: 3em;
    display: flex;
    flex-direction: row;
    justify-content: space-around;
    flex-wrap: wrap;
    max-width: 100%;
    max-height: 94%;
    overflow: scroll;
`;
const AddCardProduct = styled.div`
    width: 414px;
    height: 362px;
    padding: 12px;
    border-radius: 27px;
    background-color: #0C0C0C99;
    display: grid; 
    grid-template-columns: 1fr; 
    grid-template-rows: 0.3fr 1.7fr; 
    gap: 0px 0px; 
    grid-template-areas: 
    "header"
    "body"; 
    cursor: pointer;
    align-items:end;
    justify-items:center;
    transition: all ease-in-out 100ms;
    &:active{
        transform: scale(.98);
    }
`;
const CardProduct = styled.div`
        max-width:  432px;
        max-height: 325px;
        overflow: hidden;
        display: grid;
        position: relative;
        grid-template-columns: 1fr;
        grid-template-rows: 3fr .7fr;
        grid-template-areas: "product" "title";
        margin: 1em 1em 0px 0px;
`;
const ImageAndStatus = styled.div`
    border-radius: 17px;
    background-color: #ccc;
    display: grid;
    grid-template-columns: 1fr;
    grid-template-rows: 3fr 1fr;
    grid-template-areas: "image" "status";
    align-items: center;
    overflow: hidden;
`;

const TitleProduct = styled.p`
    grid-area: title;
    font-size: 12px;
    font-weight: 700;
    color: #fff;
    text-align: center;
`;

const Status = styled.div<{ status?: boolean }>`
    grid-area: status;
    font-family: 'Lato', sans-serif;
    font-size: 12px;
    width: 100%;
    height: 100%;
    background-color: ${({ status }) => status ? "#26C123" : "#FF5D6D"};
    color: #fff;
    text-align: center;
    padding-top: 3px;
`;

const Image = styled.img`
    grid-area: image;
    /* width: 79px;
    height: 93px; */
    width: 50%;
    height: 80%;
    border-radius:17px 17px 0px 0px;
`;

const HeaderCatalog = styled.div`
  width: 100%;
  height: 89;
`;

const HeaderTitle = styled.p`
  font-family: Lato;
  font-size: 20;
`;


const AddCardText = styled.div`
    grid-area: header;
    border-bottom: 1px solid #e2e2e299;
    color: #fff;
    text-align: center;
    display: grid;
    align-items: center;
    font-size: 21px;
`;