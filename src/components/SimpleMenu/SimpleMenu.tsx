import Close from "components/Icons/Close";
import { Minimize } from "components/Icons/Minimize";
import { FC } from "react";

import './SimpleMenu.css';

export const SimpleMenu: FC = () => {

    const closeWindow = () => {
        let win = window as any;
        win?.electron.ipcRenderer.close()
    }

    const minimizeWindow = () => {
        let win = window as any;
        win?.electron.ipcRenderer.minimize();
    }


    return (
        <div className="simple-menu--container">
            <div className="simple-menu--control-buttons">
                <Minimize
                    className="animated-icon"
                    onClick={minimizeWindow}
                    style={{
                        alignSelf: "center",
                        // margin:"0px 10px 10px 0px" 
                    }}
                />

                <Close
                    className="animated-icon"
                    onClick={closeWindow}
                    style={{
                        alignSelf: "center",
                        // margin:"0px 0px 0px 10px " 
                    }} />

            </div>

        </div>


    )

}