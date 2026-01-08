import "./login.css"
import { useNavigate } from "react-router"
import eye from '../assets/eye.svg'
import { useEffect } from "react";

export const LoginState = ({}) =>{
    //localStorage.clear();

    const navigate = useNavigate();

    const getData = async(event) =>{
        event.preventDefault();
        const username = event.target[0].value;
        const password = event.target[1].value;
        
        const key = await fetch('https://apitienda-fibr.onrender.com/login',{
            method: 'post',
            headers:{
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({username, password})
        }).then((data) => data.json())
        //console.log(key.token)
        key === "unauthorized"? alert("username or wrong password"): (localStorage.setItem('keyStore', key.token), navigate('/store'));
    }

    const registerUser = () =>{
        navigate('/register')
    }

    const showPass = () =>{
        const pass = document.querySelector('.passwordInput');
        if(pass.type === "password"){
            pass.type = 'text'
        }else{
            pass.type = 'password'
        }
    }

    useEffect(() =>{
        const key = localStorage.getItem('keyStore')
        //console.log(key)
        if(key === null){
            //console.log('entra')
        }else{
            navigate('/store')
        }
    },[])

    return(
        <>
            <div className="containerLogin">
                <div className="loginMain">
                    <h1>Login</h1>
                    <form onSubmit={getData} className="inputInfo" method="post">
                        <div className="inputD">
                            <input type="text" />
                        </div>
                        <div className="inputD">
                            <input className="passwordInput" type="password" />
                            <img className="eyeImg" onClick={showPass} src={eye} alt="" />
                        </div>
                        <button className="btnLogin">Login</button>
                    </form>
                    <div className="register">
                        <p>Register for free <a href="" onClick={registerUser}>Register</a></p> 
                    </div>
                </div>
            </div>
        </>
    )
}