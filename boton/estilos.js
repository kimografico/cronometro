const style = /* css */ `
    button {
        height: 35px;
        width: 110px;
        border-radius: 32px;
        border-style: solid;
        border-width: 0px;
        font-family: Verdana,Geneva,sans-serif;
        cursor: pointer;
        &:hover {
            background: #ddd;
        }     
    }
    button:active {
        box-shadow: inset 0px 1px 2px 0px rgba(0,0,0,0.75);
        transform: translateY(4px);
    }
    button:focus {
        outline: none;
    }
`;
export default style;
