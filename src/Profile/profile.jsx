import { useCallback, useState, useEffect } from 'react';
import './profile.css';
import { useNavigate } from 'react-router';
import upload from '../assets/upload.svg'
import noImage from '../assets/No_image.jpg'


export const ProfileInfo = ({}) =>{
    const navigate = useNavigate();
    const[info, setInfo] = useState({
        name: '',
        lastname: '',
        day: '',
        month: '',
        year: '',
        image: null,
        username: ''
    })
    

    const getInfo = useCallback(async() =>{
        const userInfo = await fetch('http://localhost:8080/v16/store/getUser/photo',{
            method: 'get',
            headers: {
                'Content-Type':'Application/json',
                "Authorization": `bearer ${localStorage.getItem('keyStore')}`
            }
        }).then((data) => data.json())
        console.log(userInfo[0].user)
        if(userInfo[0].user.image === ''){
            userInfo[0].user.image = noImage
        }
        setInfo(userInfo[0].user)
    }, [])

    useEffect(() => {
        const key = localStorage.getItem('keyStore')
        if (key === null) {
            navigate('/')
        }{
            getInfo();
        }
    }, [])

    return(
        <>
            <div className="profileContainer">
                <section className="fotoContainer">
                    <div className="photoSelect">
                        <img className='profilePhoto' src={info.image} alt="" />
                        <div className="changePhoto">
                            <label className='labelInput' htmlFor="profileP"><img className='change' src={upload} alt="" /></label>
                            <input className='takePhoto' type="file" id='profileP'/>
                        </div>
                    </div>
                    <p className='username'>{info.username}</p>
                </section>

                <section className='personalData'>

                    <div className="containerInfo">
                        <div className='tag'>
                            <span><strong>Name:</strong></span>
                        </div>
                        <div className='dataUser'> 
                            <span>{info.name}</span>
                        </div>
                    </div>
                    <div className="containerInfo">
                        <div className='tag'>
                            <span><strong>Lastname:</strong></span>
                        </div>
                        <div className='dataUser'>
                            <span>{info.lastname}</span>
                        </div>
                    </div>
                    <div className="containerInfo">
                        <div className='tag'>
                            <span><strong>Birthday:</strong></span>
                        </div>
                        <div className='dataUser'>
                            <span>{info.day}/{info.month}/{info.year}</span>
                        </div>
                    </div>

                </section>

                <section className='options'>
                        <ul className='listaOptions'>
                            <li className='storeBtn'><a href="http://localhost:5173/store">Inicio</a></li>
                            <li className='allProducts'><a href="http://localhost:5173/store/edit/product">All products</a></li>
                            <li className='newProduct'><a href="http://localhost:5173/store/add/product">Agregar producto</a></li>
                        </ul>
                </section>
            </div>
        </>
    )
}