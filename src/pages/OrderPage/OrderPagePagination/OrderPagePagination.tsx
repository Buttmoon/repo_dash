import { FC, useState } from "react";
import Pagination , { PaginationProps } from '@mui/material/Pagination';
import { alpha, styled } from '@mui/material/styles';
import './OrderPagePagination.css'

export interface OrderPagePaginationProps{
    count : number

    onPageChanged ?: ( pageNum : number ) => void  
    startPage ?: number

}

const StyledPagination = styled( Pagination )<PaginationProps>( (  ) => {
    return {
        marginLeft : '20px',
        maxWidth : '400px',
        '& .Mui-selected' : {
            backgroundColor : '#4D9FEB !important',
            color : 'white'
        },
        '& li button' : {
            backgroundColor : 'white',
            color: 'black',
            fontSize : '16px',
            fontWeight : 'bold'
        }
    }
} )


export const OrderPagePagination : FC<OrderPagePaginationProps> = ({ count , startPage , onPageChanged }) => {

    const [ currentPage , setCurrentPage ] = useState(startPage || 1 );

    const handleSwitchers = ( switchType : 'inc' | 'dec' = 'inc' ) => {
        if( switchType === 'inc' && currentPage < count )
        {
            setCurrentPage( prev => prev+1 )
            onPageChanged( currentPage + 1 )
        }

        if( switchType === 'dec' && currentPage > 1 )
        {
            setCurrentPage( prev => prev - 1 )
            onPageChanged( currentPage - 1 ) 
        }
    }

    return (

        <div className="order-page--pagination--container">

            <div className="pagination--page-numbers">
                <StyledPagination 
                    className="mui-pagination"  
                    count = { count } 
                    page={currentPage} 
                    onChange = { (event , page) =>  { if( page !== currentPage ){ setCurrentPage(page); onPageChanged(page) } } }  
                    hideNextButton hidePrevButton 
                />
            </div>
            <div className="pagination--page-switchers">
                <div className="switch"  onClick = { () => handleSwitchers('dec') } >  <span> { '<' }</span> </div>
                <div className="switch" onClick = { () => handleSwitchers('inc') }>  <span> { '>' }</span> </div>
            </div>
        </div>

    )

}