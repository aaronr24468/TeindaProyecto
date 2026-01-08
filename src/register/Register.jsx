import './register.css'
import eye from '../assets/eye.svg';
import { useNavigate } from 'react-router';

export const RegisterUser = ({}) =>{
    let navigate = useNavigate();
    let image, image2;

    const getImage = (event) =>{
        console.log(event.target.files[0])
        image = event.target.files[0];
        console.log(image)
    }

    const getData = async(event) =>{
        event.preventDefault();
        const birth = event.target[2].value.split('-')
        const data = {
            name: event.target[0].value,
            lastname: event.target[1].value,
            day: Number(birth[2]),
            month: Number(birth[1].slice(1)),
            year: Number(birth[0]),
            username: event.target[3].value,
            password: event.target[4].value
        }
        //const jsonData = JSON.stringify(data)
        const formData = new FormData();
        formData.append('image', image)

        const response = await fetch('https://apitienda-fibr.onrender.com/register',{
            method: 'post',
            headers: {
                'Content-Type':'application/json'
            },
            body: JSON.stringify(data)
        }).then((res) =>res.json());
        
        if(response === 'S'){
            navigate('/')
        }else{
            alert("No se pudo hacer el registro")
        }
    }

    const showPassword = (event) =>{
        const passInput = document.querySelector('.registerPassword');
        passInput.type === "password"? passInput.type='text':passInput.type='password'
    }

    return(
        <>
            <div className="containerRegister">
                <form onSubmit={getData} className='registerContent' action="" method='post'>
                    <h1>Register</h1>
                    <section className="nameUser">
                        <label htmlFor="">Name</label>
                        <div className="inputData">
                            <input type="text" placeholder='Name'/>
                            <input type="text" placeholder='Lastname'/>
                        </div>
                    </section>
                    <section className="birthD">
                        <label htmlFor="">Birthday</label>
                        <div className="birthData">
                            <input type="date" placeholder='Day'/>
                        </div>
                    </section>
                    <section className='userData'>
                        <label htmlFor="">User</label>
                        <div className="userData">
                            <input className='userN' type="text" placeholder='Username'/>
                            <div className="pas">
                                <input className='registerPassword' type="password" placeholder='Password'/>
                                <img onClick={showPassword} className='show' src={eye} alt="" />
                            </div>
                        </div>
                    </section>
                    <button className='btnRegister' type='submit'>Register</button>
                </form>
            </div>
        </>
    )
}