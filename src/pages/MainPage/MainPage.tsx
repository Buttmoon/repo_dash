import React, { FC, useEffect, useMemo, useReducer, useState } from 'react'

import './MainPage.css';
import './IncomeDatePicker.css';
import { Chart } from "react-google-charts";
import DatePicker from 'react-datepicker';
import AdapterDateFns from '@mui/lab/AdapterDateFns';
import { StaticDateRangePicker, LocalizationProvider } from '@mui/lab';
import { StaticDateRangePickerProps } from '@mui/lab/StaticDateRangePicker';
import { TextField } from '@mui/material';
import "react-datepicker/dist/react-datepicker.css";
import { observer } from 'mobx-react-lite';
import { usePersistentStore } from 'store';
import styled from '@emotion/styled';

const MainPage = ({ match, location, history,...props }) => {
    const [sizes, setSizes] = useState<{ w?: number, h?: number }>({} as any)

    let today = (n:number)=>new Date(new Date().getFullYear(), new Date().getMonth(), new Date().getDay(), n)

    useEffect(() => {
        let win = window;
        setSizes(s => ({ ...s, w: win?.screen.availWidth, h: win?.screen.availHeight }))
        win?.addEventListener("resize", (event) => {
            setSizes(s => ({ ...s, w: win?.screen.availWidth, h: win?.screen.availHeight }))
        })
        try {
             console.log('Ok')
        } catch (error) {
            console.log('erro', error)
            
        }
        return () => win?.removeEventListener("resize", () => null)
    }, [])
    return (
        <MainPageWrapper >
            {/* online  user monitor */}
            {useMemo(() => <OnlineUsersChart
                chartType="LineChart"
                loader={<div>Loading users Chart</div>}
                height={sizes.h * .4}
                width={sizes.w}
                data={[
                    [{ type: "date", label: "Время" }, { type: "number", label:"IOS" }, { type: "number", label:"ANDROID" }],
                    [today(0), 1000, 400],
                    [today(1), 1170, 460],
                    [today(2), 660, 1120],
                    [today(3), 1000, 400],
                    [today(4), 1030, 540],
                    [today(5), 1170, 460],
                    [today(6), 660, 1120],
                    [today(7), 1030, 540],
                    [today(8), 1170, 460],
                    [today(9), 660, 1120],
                    [today(10), 1000, 400],
                    [today(11), 1000, 400],
                    [today(12), 1170, 460],
                    [today(13), 660, 1120],
                    [today(14), 1030, 540],
                    [today(15), 1000, 400],
                    [today(16), 1170, 460],
                    [today(17), 1030, 540],
                    [today(18), 660, 1120],
                    [today(19), 1030, 540],
                    [today(20), 1000, 400],
                    [today(21), 1170, 460],
                    [today(22), 660, 1120],
                    [today(23), 1030, 540],
                    // [today(24), 1030, 540],
                ]}
                options={{
                    colors: ["#336CFB", "#FAC032"],
                    hAxis: {
                        title: 'Время',
                        // ticks: [
                        //     today(0),
                        //     today(1),
                        //     today(2),
                        //     today(3),
                        //     today(4),
                        //     today(5),
                        //     today(6),
                        //     today(7),
                        //     today(8),
                        //     today(9),
                        //     today(10),
                        //     today(11),
                        //     today(12),
                        //     today(13),
                        //     today(14),
                        //     today(15),
                        //     today(16),
                        //     today(17),
                        //     today(18),
                        //     today(19),
                        //     today(20),
                        //     today(21),
                        //     today(22),
                        //     today(23)
                        //    ]
                    },
                    height: sizes.h * .4,
                    width: sizes.w,
                    vAxis: {
                        title: '',
                        // viewWindow: {
                        //     max: 10000
                        //   }
                    },
                    legend: { position: "top", maxLines: 3 },
                    title: "пользователи",

                    series: {
                        0: { curveType: 'function' },
                        1: { curveType: 'function' }
                    },
                    chartArea: { width: "85%", height: "auto" }
                }}
                rootProps={{ 'data-testid': '2' }}
            />, [sizes])}
            {/* data filtring by date tool */}
            <IncomesDataWrapper>
                <LeftIncomesNode  >
                    <LocalizationProvider dateAdapter={AdapterDateFns}>
                        <StyledStaticDateRangePicker
                            showToolbar={false}
                            disableHighlightToday={true}
                            // value={dateRangePickerValue}
                            value={[null, null]}
                            // onChange={setDateRangePickerValue}
                            onChange={(v: any) => null}
                            renderInput={(startProps, endProps) => {
                                return (
                                    <React.Fragment>
                                        <TextField {...startProps} />
                                    </React.Fragment>
                                )
                            }}

                        />
                    </LocalizationProvider>
                    <FilterActionsWrapper className="buttons">
                        <button className="cancel animated-icon" > Cancel </button>
                        <button className="filter animated-icon" >  Filter  </button>
                    </FilterActionsWrapper>
                </LeftIncomesNode>
                <CenterIncomesNode>
                <div className="chart--header" >
                        {/* <DatePicker
                            onChange={(s: any) => null}
                            startDate={incomeStartDate}
                            endDate={incomeEndDate}
                            selectsRange
                            dateFormat="MMM yyyy"
                        /> */}
                        <div className="title">  <span>Доходы</span>  </div>
                    </div>
                    <div className="total--income">
                        <div className="total--income--head"> Доход за семестр </div>
                        <div className="total--income--number"> {0}₽ </div>
                    </div>
                    <div className="total--income">
                        <div className="total--income--head"> Месячный доход</div>
                        <div className="total--income--number"> {0}₽ </div>
                    </div>
                    <div className="total--income">
                        <div className="total--income--head"> Сегодняшний доход </div>
                        <div className="total--income--number"> {0}₽ </div>
                    </div>
                </CenterIncomesNode>
                {/* data filtring by date tool */}
                <RightIncomesNode>
                    {/* income charts */}
                    {useMemo(()=><IncomeChart
                        chartType="AreaChart"
                        className={"main-page--graph"}
                        loader={<div>Loading users Chart</div>}
                        data={[
                            ["Месяц", "Продажи"],
                            ["Январь", 10200],
                            ["Февраль", 12170],
                            ["Март", 66200],
                            ["Май", 10230],
                            ["Июнь", 66200],
                            ["Июль", 63200],
                            ["Август", 61200],
                            ["Сентябрь", 81200],
                            ["Ноябрь", 56200],
                            ["Декабрь", 51200],
                        ]}
                        options={{
                            curveType: "function",
                            colors: ["#FAC032"],
                            hAxis: {
                                title: 'Time',
                                maxTextLines:8
                            },
                            vAxis: {
                                title: '',
                                maxTextLines:8
                            },
                            width: sizes.w*.54,
                            height: sizes.w*.5*.7,
                            legend: { position: "top", maxLines: 3 },
                            title: "",
                            series: {
                                0: { curveType: 'function' },
                                1: { curveType: 'function' },
                            },
                            chartArea: { width: "85%", height: "auto" }
                        }}

                        rootProps={{ 'data-testid': '3' }}
                    />, [sizes])}

                    {/* income total */}
                </RightIncomesNode>
            </IncomesDataWrapper>
        </MainPageWrapper>
    )
}
const MainPageWrapper = styled.div`
  background-color: #13202F;
  width: 100%;
  height: 100%;
  display: grid; 
  grid-template-columns: 1fr; 
  grid-template-rows: 1fr 1fr; 
  gap: 0px 0px; 
  grid-template-areas: 
    "online_users"
    "incomes"; 
`;



const StyledStaticDateRangePicker = styled(StaticDateRangePicker)<StaticDateRangePickerProps>(() => {
    return {
        backgroundColor: '#13202F',
        color: 'white !important',
        '& .PrivatePickersToolbar-root': {
            display: 'none'
        },

        '& .PrivatePickersSlideTransition-root': {
            minHeight: '248px'
        },

        '& div.MuiDateRangePickerDay-root.MuiDateRangePickerDay-rangeIntervalDayHighlight': {
            backgroundColor: '#404A50'
        },

        '& div.css-1n2mv2k': {
            borderBottom: "2px solid white"
        },

        '& button.MuiButtonBase-root.MuiPickersDay-today': {
            border: "1px solid white"
        },

        '& button': {
            color: 'white',
            fontSize: '14px'
        },
        '& span': {
            color: 'white'
        }


    }
})
const OnlineUsersChart = styled(Chart)`
    margin-top:47px;
    color: aliceblue;
    border-top-left-radius: 20px;
    overflow: hidden;
    display: flex;
    grid-area: online_users;
    height:100%;
    width:100%;
    rect {
    fill: none !important;
    }
    text {
    fill: white;
    font-size: 11px ;
    }
    .google-visualization-tooltip text{
        fill: black;
    }
`;
const IncomeChart = styled(Chart)`
    color: aliceblue;
    rect {
    fill: none !important;
    }
    text {
    fill: white;
    font-size: 10px;
    }
    .google-visualization-tooltip text {
        fill: black;
    }
`;
const IncomesDataWrapper = styled.div`
    display: grid; 
    grid-template-columns: .51fr 1fr .31fr; 
    grid-template-rows: 1fr; 
    gap: 0px 0px; 
    grid-template-areas: 
      "left-incomes right-incomes center-incomes"; 
    grid-area: incomes; 
`;
const LeftIncomesNode = styled.div`
    grid-area: left-incomes;
    display:flex;
    justify-content: center;
    align-items: flex-end;
    flex-direction: column;
    .buttons{
    display: flex;
    align-items: center;
    width:80%;
    justify-content: center;
    }
`;
const CenterIncomesNode = styled.div`
    grid-area: center-incomes;
    display:flex;
    justify-content: center;
    align-items: flex-start;
    flex-direction: column;
    .chart--header{
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    }
    .chart--header .title{
    color: white;
    
    display: flex;
    align-items: center;
    justify-content: center;

    font-family: "Montserrat-Bold";
    font-size: 24px;
    font-weight: bold;

    margin-top: 10px;
    /* margin-left: 50px; */

    }   
    .chart--header .datepicker{
    display: flex;
    justify-content: center;
    align-items: center;
    height: 50px;
    }
    .total--income{
    width : 100%;
    margin-top: 10px;
    /* margin-left: 100px; */
    display : flex;
    flex-direction: column;
    }

    .total--income--head{
    color: #9c9c9c ;
    font-size: 12px;
    }

    .total--income--number{
    color : white;
    font-weight: bold;
    font-size: 24px;
    font-family: "Montserrat-Bold";
    font-style: normal;
    letter-spacing: 2px;
    margin-top: 10px;
    }
`;
const RightIncomesNode = styled.div`
    grid-area: right-incomes;
    display: flex;
    align-items: center;
    justify-content: space-around;
    flex-direction: column;
    .chart--header{
    display: flex;
    width: 100%;
    height: 50px;
    justify-content: space-between;
    }
    .chart--header .title{
    color: white;
    display: flex;
    align-items: center;
    justify-content: center;
    font-family: "Montserrat-Bold";
    font-size: 24px;
    font-weight: bold;
    margin-top: 10px;
    margin-left: 50px;
    } 
    .chart--header .datepicker{
    display: flex;
    justify-content: center;
    align-items: center;
    height: 50px;
    }
    .main-page--graph {
    background-color: #00000000;
    width: 90%;
    height: 300px;
    border : 1px solid #00000000;
    }
    .main-page--graph rect {
    fill: none !important;
    }
    .main-page--graph text {
    fill: white;
    } 
    .total--income{
    width : 100%;
    margin-top: 30px;
    margin-left: 100px;
    display : flex;
    flex-direction: column;
    }
    .total--income .total--income--head{
    color: #9c9c9c ;
    font-size: 17px;
    }
    .total--income .total--income--number{
    color : white;
    font-weight: bold;
    font-size: 24px;
    font-family: "Montserrat-Bold";
    font-style: normal;
    letter-spacing: 2px;
    margin-top: 10px;
    }
`;
const FilterActionsWrapper = styled.div`
    display: flex;
    justify-content: space-around;
    align-items: center;
    flex-direction: row;
    flex-wrap: nowrap;
    button {
        outline: none;
        width: 96px;
        height: 32px;
        border-radius: 4px;
        color: #fff;
        outline-style: none;
        margin: 0px 1em;
    }
    button.cancel {
        border: 1px solid #E5E5E5;
        box-sizing: border-box;
        background-color: #13202F;   
    }
    button.filter {
        border: none;
        background: #007AFF;
    }
`;

export default observer(MainPage);