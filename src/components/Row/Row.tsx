import { FC } from "react";
import './Row.css';

interface Row{
    children : React.ReactChild | React.ReactChild[],
    justifyContent ?: 'center' | 'space-around' | 'space-between' | 'flex-start' | 'flex-end'
    alignItems ?: 'center' | 'space-around' | 'space-between' | 'flex-start' | 'flex-end'

}

export const Row : FC<Row> = ( { children , justifyContent , alignItems ,  ...props } ) => {
    return (

        <div className="row" {...props} style = {{ justifyContent : justifyContent , alignItems : alignItems  }}>
            { children }
        </div>
    )
}