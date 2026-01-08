import { useCallback, useState, useEffect } from 'react';
import './profile.css';
import { useNavigate } from 'react-router';
import upload from '../assets/upload.svg'
import noImage from '../assets/No_image.jpg'


export const ProfileInfo = ({}) =>{
    const [id, setId] = useState(null)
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

    const uploadImageProfile = async(event) =>{
        const file = event.target.files[0]
        const formData = new FormData();
        formData.append('image', file);
        console.log(id)
        const resP = await fetch(`https://apitienda-fibr.onrender.com/v16/store/profile/photo/${id}`,{
            method: "post",
            headers:{
                "Authorization": `bearer ${localStorage.getItem('keyStore')}`
            },
            body: formData
        }).then((res) =>res.json())
        if(resP === "S"){
           const newToken =  await fetch('https://apitienda-fibr.onrender.com/v16/store/tokenRefresh',{
                method: 'get',
                headers:{
                    "Authorization": `bearer ${localStorage.getItem('keyStore')}`
                }
            }).then((res) => res.json());
            localStorage.setItem('keyStore', newToken)
            location.reload();
            navigate('/store/profile')
        }else{
            alert('something went wrong')
        }
    }

    const getInfo = useCallback(async() =>{
        const userInfo = await fetch('https://apitienda-fibr.onrender.com/v16/store/getUser/photo',{
            method: 'get',
            headers: {
                'Content-Type':'Application/json',
                "Authorization": `bearer ${localStorage.getItem('keyStore')}`
            }
        }).then((data) => data.json())
        console.log(userInfo[0].user)
        if(userInfo[0].user.image.length === 0){
            userInfo[0].user.image = noImage
        }
        setId(userInfo[0].user.id)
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
                            <input onChange={uploadImageProfile} className='takePhoto' type="file" id='profileP'/>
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