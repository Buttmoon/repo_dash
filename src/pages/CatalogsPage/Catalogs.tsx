import React, { useState , useEffect} from "react";
import { observer } from "mobx-react-lite";
import styled from "@emotion/styled";
import ScrollContainer from 'react-indiana-drag-scroll';
import { useTranslation } from "react-i18next";
import { Link, useHistory } from "react-router-dom";
import catalogs from "./dummy"
import { usePersistentStore } from 'store';
import { Alert } from "@mui/material";

export const CatalogsPage = observer(({ match, location, history, ...props }: any) => {
    const { machine } = usePersistentStore()
    const { t, i18n } = useTranslation();
    const [showProduct, setShowProduct] = useState(false);
    const route = useHistory()
    const [selected, setSetected] = useState({} as any);
    const {catalogsStore, KastilStore} = usePersistentStore()

    const [modalError,setModalError] = useState({
        msg:'',
        error:false
    })

    const [addTitle,setAddTitle] = useState('');

    const sendToProduct = (pr: any) => {
        setSetected(pr)
        setShowProduct(s=>!s)
    }

    useEffect(() => {

}
    , [])
    return (
        <>
            <ProductsPageWrapper className="fixBorders">
                <Scroller>
                    {
                        modalError.error ? 
                            (
                            <ErrorWrapper onClick={()=>{
                                setModalError({
                                    error:false,
                                    msg:''
                                })
                            }}>
                                <ModalAlert onClick={()=>{
                                    setModalError({
                                        error:false,
                                        msg:''
                                    })
                                }}>
                                    {modalError.msg}
                                </ModalAlert>
                            </ErrorWrapper>
                            )
                            :
                            (
                                <></>
                            )
                    }

                    {
                        KastilStore.name == 'Администратор' ? 
                        <CardAddWrapper>
                        <AddCardText>
                            Добавить Категорию
                        </AddCardText>
                        <AddContainer>
                            <InputCardTitle 
                            placeholder="Название Категории"
                            type={'text'} onChange={(e)=>{
                                setAddTitle(e.target.value)
                                
                            }}/>
                            <AddButton 
                            // disabled
                            onClick={()=>{
                              let a = catalogsStore.addCatalog(addTitle)
                                        setModalError({
                                            error: a.error,
                                            msg:a.msg
                                        })
                                    
                            }}>
                                Добавить
                            </AddButton>
                        </AddContainer>
                    </CardAddWrapper>
                    : 
                    <></>
                    }
                    {
                       
                        catalogsStore.Catalogslist().map((s, i) => (
                            
                            <CardWrapper key={"ctlg"+i} showProduct={showProduct&&s.id==selected.id}  onClick={() =>{ 
                                sendToProduct(s)
                                route.push(`catlg/${s.id}`)
                            }
                                }>
                                <HeaderCard>
                                    {s.name}
                                </HeaderCard>
                                <BodyCard  >
                                    {
                                            s?.Products.map((p, n) => (
                                                <CardProduct key={"prds"+n} onClick={()=>{
                                                    // route.push(`catlg/${s.id}`)  
                                                }} >
                                                    <ImageAndStatus>
                                                        <Image src={p.img} />
                                                        {/* <Status status={p.status[0].status}>
                                                            {p?.status[0].status ? t("active") : t("inactive")}
                                                        </Status> */}
                                                    </ImageAndStatus>
                                                    <TitleProduct>
                                                    {
                                                        p.name.length < 12 ? p.name : p.name.slice(0,11)
                                                    }
                                                    </TitleProduct>
                                                </CardProduct>
                                            ))
                                    }
                                </BodyCard>
                            </CardWrapper>
                        ))
                    }
                </Scroller>
            </ProductsPageWrapper>

        </>
    )
})
const ModalAlert = styled.div`
    width:400px;
    height:40px;
    border-radius: 27px;
    background-color: red;
    position:absolute;
    top:200px;
    text-align:center;
    color:#fff;
    font-weight:bold;
    display: flex;
    flex-direction:column;
    justify-content:center;
`;
const ErrorWrapper = styled.div`
    width:100%;
    height:100%;
    background-color: rgba(164, 157, 160, 0.3);
    display:flex;
    justify-content:space-evenly;
    position:absolute;
`;
const ProductsPageWrapper = styled.div`
    background-color: #13202F;
    width: 100%;
    height: 100%;
`;

const CardWrapper = styled.div<{showProduct:boolean}>`
    width: 414px;
    height: 332px;
    padding: 1px;
    border-radius: 27px;
    background-color: #0C0C0C99;
    margin: 1em;
    display: grid; 
    grid-template-columns: 1fr; 
    grid-template-rows: 0.3fr 1.7fr; 
    gap: 0px 0px; 
    grid-template-areas: 
    "header"
    "body"; 
    cursor: pointer;
    transition: all ease-in-out 100ms;
    &:active{
        transform: scale(.98);
    }
`;

const CardAddWrapper = styled.div`
    width: 414px;
    height: 100px;
    padding: 10px;
    border-radius: 27px;
    background-color: #0C0C0C99;
    margin: 1em;
    display: grid; 
    grid-template-columns: 1fr; 
    grid-template-rows: 0.3fr 1.7fr; 
    gap: 0px 0px; 
    grid-template-areas: 
    "header"
    "body"; 
    cursor: pointer;
    transition: all ease-in-out 100ms;
    &:active{
        transform: scale(.98);
    }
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
const BodyCard = styled.div`
    grid-area: body;
    display: flex;
    flex-direction: row;
    flex-wrap: wrap;
    padding: 1em;
    justify-content: space-around;
    align-items: baseline;
    overflow: hidden;
`;
const InputCardTitle= styled.input`
    width:50%;
    height: 45%;
    position:'absolute';
    top:0px;
    left:10px;
`;
const CardProduct = styled.div`
        max-width: 79px;
        max-height: 150px;
        overflow: hidden;
        display: grid;
        grid-template-columns: 1fr;
        grid-template-rows: 3fr .7fr;
        grid-template-areas: "product" "title";
        margin-top: 1em;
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
const AddCardText = styled.div`
    grid-area: header;
    border-bottom: 1px solid #e2e2e299;
    color: #fff;
    text-align: center;
    display: grid;
    align-items: center;
    font-size: 21px;
`;
const HeaderCard = styled.div`
    grid-area: header;
    border-bottom: 1px solid #e2e2e299;
    color: #fff;
    text-align: center;
    display: grid;
    align-items: center;
    font-size: 21px;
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
    width: 79px;
    height: 93px;
    border-radius:17px 17px 0px 0px;
`;
const AddContainer = styled.div`
    display: flex;
    justify-content:space-between;
    align-items:center;
    width: 100%;
`;
const AddButton = styled.button`
    postion:relative;
    right: 2%;
    width: 30%;
    height: 50%;
`;