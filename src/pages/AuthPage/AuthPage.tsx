import React, { FC, useEffect, useState } from "react";

import './AuthPage.css';

import eyesImg from '../../../assets/images/eyes.svg';
import { AuthService } from "services/auth.service";
import { FP, resize } from "tools/fingerprint";
import { SimpleMenu } from "components/SimpleMenu/SimpleMenu";
import { socketIO } from "services";
import QRCode from "react-qr-code";
import { useHistory } from "react-router";
import OtpInput from 'react-otp-input';
import { usePersistentStore } from "store";
import { observer } from "mobx-react-lite";
export default observer(({ children, ...props }) => {
    const [activemachine, setActivemachine] = useState<boolean>(false)
    const [qrcodeopen, setQrcodeopen] = useState<boolean>(false)
    const [qrcode, setqrcode] = useState<string>("")
    const [key, setKey] = useState<string>('');
    const [otpcode, setOtpCode] = useState<string>('');
    const [loading, setLoading] = useState(false);
    const { machine } = usePersistentStore()
    const store = usePersistentStore()
    let auth = new AuthService();
    const nav = useHistory()
    const [otperror, setOtperror] = useState(false)
    const check = (fn: () => void) => {
        setLoading(true)
        auth.check().then((res: any) => {
            if (res.status) {
                console.log(res)
                setActivemachine(true);
                fn()
            } else {
                setActivemachine(false)
            }
            setOtperror(true)
            setLoading(false)
        }).
            catch((err) => {
                setLoading(false)
                setActivemachine(false)
                setOtperror(true)
            })
    }

    const activate = () => {
        setLoading(true)
        FP().then((deviceid) => {
            if (deviceid) {
                socketIO("login").emit("call", "licence.activate", { deviceid, key }, (error, response) => {
                    console.log(error, response);
                    setLoading(false)
                    if (!error && response.status) {
                        setqrcode(response.authurl)
                    } else {
                        setqrcode("")
                    }
                })
            }
        })
    }
    useEffect(() => {
        check(() => null)
        resize(452, 855).then(() => {
            console.log("login resize");
        })
        //kastil
        store.KastilStore.flush()
        // store.KastilStore.setKastil('Администратор')
        store.KastilStore.setKastil('Башня Империя')

        return () => {
            resize(window.screen.availWidth, window.screen.availHeight).then(() => {
                console.log("main resize");
            })
        }
    }, [])
    const loginUser = () => {
        setLoading(true)
        setOtperror(false)
        auth.login(otpcode).then((res: any) => {
            if (res && res.status) {
                console.log(res)
                machine.setSsid(res.ssid || res.result?.ssid)
                if(res.result?.ssid!) machine.setIsmaster(res.result?.ssid)
                nav.push("/")
            } else {
                machine.setSsid(res.ssid || res.result?.ssid)
                setLoading(false)
                check(() => null)
                setOtpCode("");
                setOtperror(true)
            }
        }).catch((err) => {
            check(() => null)
            setLoading(false)
            setOtperror(true)
        })
        
    }
    

    //tst
    console.log("qrcode",{
        activemachine:activemachine,
        qrcode:qrcode,
        machine:machine.ssid
    })
    return (

        <div className="auth-page--container">
            <div className="login-form">
                <SimpleMenu />
                <div className="header">
                    <div className="eyes">
                        <img src={eyesImg} alt="" />
                    </div>
                    <div className="words">
                        <span> Привет,  </span><br />
                        <span> это PIMS </span>
                    </div>
                </div>
                <div className="body">
                    {/* <div className="custom-input">
                        <input 
                            type="text" 
                            placeholder="Login..." 
                            value = {username}
                            onChange = { ( event : React.ChangeEvent<HTMLInputElement> ) => setUsername( event.target.value ) }   
                        />
                    </div> */}
                    {
                        activemachine || qrcode ?
                            <div className="custom-input">
                                {/* <input 
                       type="otp code" 
                       placeholder="Otp code..." 
                       value = {otpcode} 
                       onChange = { ( event : React.ChangeEvent<HTMLInputElement> ) => setOtpCode( event.target.value ) }
                   /> */}
                                <OtpInput className="OtpInput" shouldAutoFocus errorStyle={{
                                    borderColor: "red"
                                }} hasErrored={otperror && !otpcode}
                                    value={otpcode}
                                    onChange={(otp) => {
                                        setOtpCode(otp)
                                        // if(String(otp)&& String(otp).length == 7){
                                        //     loginUser()
                                        // }
                                    }}
                                    isInputNum
                                    numInputs={6}
                                    containerStyle={{
                                        // maxWidth:84
                                        display: "flex",
                                        flexDirection: "row",
                                        width: "87%",
                                        justifyContent: "center"
                                    }}
                                    inputStyle={{
                                        padding: "9px 14px",
                                        marginRight: 4
                                    }}
                                />
                            </div> :
                            <div className="custom-input">
                                {
                                    (qrcode == "")
                                        ?
                                        <input
                                            style={{
                                                opacity: loading ? 0 : 1
                                            }}
                                            type="text"
                                            placeholder="licence key..."
                                            value={key}
                                            onChange={(event: React.ChangeEvent<HTMLInputElement>) => setKey(event.target.value)}
                                        />
                                        :
                                        <QRCode value={qrcode} />
                                }
                            </div>
                    }
                </div>

                <div className="footer">
                    {
                        qrcode ?
                            <div className="submit-button">
                                <button onClick={() => setqrcode("")} > {"Авторизоваться"} </button>
                            </div> :
                            <div className="submit-button">
                                {loading ? <div className="loader"><div className="btnloader"></div></div> :
                                    <button disabled={loading && activemachine} onClick={activemachine ? loginUser : activate} > {activemachine ? "Продолжить" : "Активировать"} </button>}
                            </div>}
                </div>
            </div>
        </div>


    )
})