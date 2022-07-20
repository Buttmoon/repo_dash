export const Minimize = (props : React.HTMLProps<HTMLDivElement> ) => {


    return (
        <div style={{height : '24px' , display : 'flex' , justifyContent : "center" ,alignItems : 'center'}} {...props}>
            <svg 
                // xmlns="http://www.w3.org/2000/svg" 
                width={24}
                height={24}
                fill="none"
                style = { { alignSelf : 'center' , margin:"0px 5px"  } }
                >
                <rect  width="12" height="2" rx="1" stroke="#fff" fill="#fff" x="0" y="15"></rect>
            </svg>
        </div>
    )


}