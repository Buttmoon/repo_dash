import { FC } from 'react';

import './Column.css';

export const Column : FC = ( { children , ...props } ) => {


    return(
        <div className="column">

            {children}

        </div>
    )
}