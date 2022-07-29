import React, { FC, useRef, useState } from 'react';
import { Link,useHistory } from 'react-router-dom';


import './Menu.css'
import HomeSvgIcon from 'components/Icons/HomeSvgIcon';
import Close from 'components/Icons/Close';
import DragScrollProvider from "drag-scroll-provider";
import { Minimize } from 'components/Icons/Minimize';
import ScrollContainer from 'react-indiana-drag-scroll';
import { resize } from 'tools/fingerprint';
import { LogoutRounded } from "@mui/icons-material"
import styled from "@emotion/styled";
import { usePersistentStore } from 'store';
import { CatalogService } from 'services/catalogs.service';

export const Menu : FC = ( { children , ...props } ) => {

    const route = useHistory();
    const [ selectedItem , setSelectedItem ] = useState<string>('');
    const [ draggable , setDraggable ] = useState<boolean>(false);
    const { machine } = usePersistentStore()
    const stores = usePersistentStore();
    const maximize = ()=>{
        resize(window.screen.availWidth, window.screen.availHeight).then(()=>{
            console.log("main resize");
        }) 
    }
    const loggout =  ()=>{
        if(machine.ssid) machine.setSsid("")
    }
    const closeWindow = ()=>{
        let win = window as any;
        win?.electron.ipcRenderer.close()
    }

    const minimizeWindow = () => {
        let win = window as any;
        win?.electron.ipcRenderer.minimize();
    }

    const cancelDragging = ( event : React.MouseEvent<HTMLAnchorElement> | React.MouseEvent<SVGSVGElement> ) => {
        event.stopPropagation();
        event.preventDefault();
    }
    // const { machine, hydrate } = usePersistentStore();

    const catalogsservice =  new CatalogService(machine.ssid);
    
    const loadCatalogs = async ()=>{
        let _catalogs = await catalogsservice.list();
        console.log('---');
        console.log('---');
        console.log('---');
        console.log('---');
        console.log('---');
        console.log('catalogs', _catalogs)
        console.log('---');
        console.log('---');
        console.log('---');
        console.log('---');
        console.log('---');
        stores.catalogsStore.setCatalogs(_catalogs);
     }
   
    return (
        <div className="menu--container fixBorders">
                <div onDoubleClick={maximize} style={{
                    userSelect:"none",
                    // MozWindowDragging:"unset"
                }}  onClick={() => {
                    loadCatalogs()
                    // setSelectedItem('Главная')
                    }} > 
                    {/* <div className="menu--main" onClick={() => setSelectedItem('Главная страница')}>
                        <img src={airplayIcon} alt="" />
                        <span>Главная страница</span>
                    </div> */}
                    <HomeSvgIcon className = "draggable"  />
                </div>

            <DragScrollProvider threshold={0.015} >
                {({ onMouseDown, ref }) => (
                <div className="menu--items ml-10"  ref={ref} onMouseDown={onMouseDown}>
                    <Link to="/catlg" onDragStart = { cancelDragging }>
                        <div className={ selectedItem === 'Товары' ? "menu--item selected" : "menu--item" } onClick={() => setSelectedItem('Товары')} > 
                            <span>Товары</span> 
                        </div>
                    </Link>
                    <Link to="/orders" onDragStart = { cancelDragging } onClick={
                        ()=>{
                            route.push(`orders`)
                            
                        }
                    } >
                        <div className={ selectedItem === 'Заказы' ? "menu--item selected ml-10" : "menu--item ml-10" } onClick={() => setSelectedItem('Заказы')}> 
                            <span>Заказы</span> 
                        </div>
                    </Link>

                    <Link to="/" onDragStart = { cancelDragging } >
                        <div className={ selectedItem === 'Приложение' ? "menu--item selected ml-10" : "menu--item ml-10" } onClick={() => setSelectedItem('Приложение')}>
                             <span>Приложение</span> 
                        </div>
                    </Link>

                    {/* <Link to="/" onDragStart = { cancelDragging } >
                        <div className={ selectedItem === 'Доставка' ? "menu--item selected ml-10" : "menu--item ml-10" } onClick={() => setSelectedItem('Доставка')}>
                             <span>Доставка</span> 
                        </div>
                    </Link>

                    <Link to="/" onDragStart = { cancelDragging } >
                        <div className={ selectedItem === 'Карта доставки' ? "menu--item selected ml-10" : "menu--item ml-10" } onClick={() => setSelectedItem('Карта доставки')}> 
                            <span>Карта доставки</span> 
                        </div>
                    </Link>
                    
                    <Link to="/" onDragStart = { cancelDragging } >
                        <div className={ selectedItem === 'Пользователи' ? "menu--item selected ml-10" : "menu--item ml-10" } onClick={() => setSelectedItem('Пользователи')}> 
                            <span>Пользователи</span> 
                        </div>
                    </Link> */}
                    
                </div>)}
            </DragScrollProvider>

            <TopRightMenusWrapper className="menu--control-buttons">
                <Minimize
                className="animated-icon"
                    onClick = { minimizeWindow }
                    style={{
                        alignSelf:"center",
                        // margin:"0px 10px 10px 0px" 
                    }}
                />
                <Close 
                className="animated-icon"
                onClick={closeWindow}
                style={{
                    alignSelf:"center",
                    // margin:"0px 0px 0px 10px " 
                }} />
            <LogoutRounded 
                className="animated-icon"
                style={{
                    marginLeft:4
                }}
                color="error"
                onClick={loggout}
                 />
            </TopRightMenusWrapper>
            
        </div>
    )

}
const TopRightMenusWrapper = styled.div`
    min-width: 100px;
    display: flex;
    justify-content: center;
    align-items: center;
`;