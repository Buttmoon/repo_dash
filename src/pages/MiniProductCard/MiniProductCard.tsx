import React, { FC } from "react";
import './MiniProductCard.css';

export interface MiniProductCardProps{
    image : string
    name : string
    active ?: boolean
    children ?: React.ReactChild
}

export const MiniProductCard : FC<MiniProductCardProps> = ({children , image , name  , active}) => {


    return (
        
        <div className="mini-product-card--container">
            <div className="card-image">
                <img src={ image } alt="" onMouseDown = { ( event ) => event.preventDefault() }  />
            </div>

            <div className={ active ? 'card-status active' : 'card-status inactive' }>
                <p> { active ? 'active' : 'inactive' }  </p>
            </div>

            <div className="card-footer">
                <p> { name } </p>
            </div>
        </div>
    )
}