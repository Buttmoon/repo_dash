import { SaveIcon } from 'components/Icons/SaveIcon'
import { FC } from 'react'
 
import './SaveFooter.css';

interface SaveFooterProps{
    onClick ?: (  ) => void
    disabled ?: boolean
}

export const SaveFooter : FC<SaveFooterProps> = ({ onClick , disabled }) => {

    return(

        <div className="save-footer--container">
            <div className={ disabled ?  "save-btn disabled" : "save-btn" } onClick={ !disabled ? onClick : () => {}} >
                <div className="icon"> <SaveIcon style={{ transform : 'scale(1.5)' }}/> </div>
                <div className="text"> <span> Сохранить </span> </div>
            </div>
        </div>

    )

}