import { SearchIcon } from "components/Icons/SearchIcon";
import React, { FC, useState } from "react";
import './SearchBar.css';

export interface SearchBarProps{
    value : string | number,
    placeholder ?: string,

    onChange : ( value : string ) => void

}

export const SearchBar : FC<SearchBarProps> = ({ value , placeholder , onChange }) => {

    return (
        <div className="search-bar--container">

            <input 
                    type="text" 
                    value={ value } 
                    onChange = { ( event : React.ChangeEvent<HTMLInputElement> ) => {  onChange(event.target.value.trim()) }  } 
                    placeholder = { placeholder || '' }
            />

            <SearchIcon className = "search-icon" />

        </div>
    )

}