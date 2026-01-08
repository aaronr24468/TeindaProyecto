import './FindItem.css';
import search from '../assets/search.svg';
import logo from '../assets/logo.jpg';
import cart from '../assets/cart.svg';
import buy from '../assets/buy.svg'
import { useCallback, useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router';
import more from '../assets/more.svg'

export const FindItem = ({ }) => {

    let navigate = useNavigate();
    const [items, setItem] = useState({
        images: []
    });
    const [photo, setPhoto] = useState(null)
    const [mainPhoto, setMainPhoto] = useState(null)
    const { id } = useParams();


    const searchD = (event) => {
        event.preventDefault();
        const data = event.target[0].value
        if (data === '' || data === " ") {

        } else {
            navigate(`/store/${data}`)
        }

    }

    const showOptions = () => {
        const listaI = document.querySelector('.listaOptions').getAttribute('showi')
        if (listaI === 'hidde') {
            document.querySelector('.listaOptions').setAttribute('showi', 'show')
        } else {
            document.querySelector('.listaOptions').setAttribute('showi', 'hidde')
        }
    }

    //evento para hacer lo que el usuario elija del popup
    const ListAction = (event) => {
        // ir a inicio, prefil o hacer logout
        event.preventDefault();
        const list = event.target.innerText; // obtenemos el valor del tag
        if (list === "Log out") {
            localStorage.removeItem('keyStore'); //eliminamos el token para cerrar session
            navigate('/')
        }

    }

    //evento para cambiar la imagen cada vez que se seleccione////////////////////////////////
    const selectImage = (event) => {
        const image = event.target.src
        setMainPhoto(image)
    }
    ////////////////////////////////////////////////////////////////////////////////////////

    const showMoreDetails = (event) => {
        if (document.querySelector('.descriptionData').getAttribute('showMore') === "false") {
            document.querySelector('.descriptionData').setAttribute('showMore', 'true')
        } else if (document.querySelector('.descriptionData').getAttribute('showMore') === "true") {
            document.querySelector('.descriptionData').setAttribute('showMore', 'false')
        }
    }

    ////////////////////////////////////agregamos el producto a el carrito del usuario////////////////////////////////////
    const cartProduct = async (event) => {
        try {
            const userData = await fetch('https://apitienda-fibr.onrender.com/v16/store/getUser/photo', {
                method: 'get',
                headers: {
                    'Content-Type': 'Application/json',
                    "Authorization": `bearer ${localStorage.getItem('keyStore')}`
                }
            }).then((data) => data.json())
            const idUser = userData[0].user.id;
            const idProduct = items.id;
            const response = await fetch('https://apitienda-fibr.onrender.com/v16/store/addCart', {
                method: 'post',
                headers: {
                    'Content-Type': 'Application/json',
                    'Authorization': `bearer ${localStorage.getItem('keyStore')}`
                },
                body: JSON.stringify({ idUser, idProduct })
            }).then((data) => data.json());
            console.log(response)
            if (response === "S") {
                alert("Se agrego el producto con exito")
            } else {
                throw new Error("F");
            }
        } catch (error) {
            alert('Error al guardar el producto')
        }
    }


    const requestData = useCallback(async () => {
        ////////////////////codigo para consegir imagen de usuario logeado/////////////////////
        //hacemos fetch para obtener la foto del usuario, se manda el token y se usa la ruta que se creo para que nos entregue la info el token(JWT)
        const userPhoto = await fetch('https://apitienda-fibr.onrender.com/v16/store/getUser/photo', {
            method: "get",
            headers: {
                "Authorization": `bearer ${localStorage.getItem('keyStore')}`,
                "Content-Type": 'application/json'
            }
        }).then((data) => data.json())
        userPhoto.length === 1 ? setPhoto(userPhoto[0].profilePhoto) : '';

        ////////////////////codigo para consegir imagen de usuario logeado/////////////////////

        ///////////////////fetching item///////////////////////////////////////////////////

        //console.log(id)
        const itemD = await fetch(`https://apitienda-fibr.onrender.com/v16/store/product/${id}`, {
            method: 'get',
            headers: {
                "Content-Type": "application/json",
                "Authorization": `bearer ${localStorage.getItem('keyStore')}`
            }
        }).then((data) => data.json())
        //console.log(itemD[0])
        setItem(itemD[0])
        setMainPhoto(itemD[0].images[0])
    }, [])

    useEffect(() => {
        const key = localStorage.getItem('keyStore')
        if (key === null) {
            navigate('/')
        } else {
            requestData();
        }
    }, [])

    return (
        <>
            <div className="mainItemContent">
                <header className='head'>
                    <img className='logo' src={logo} alt="" />
                    <section className='searchSection'>
                        <form onSubmit={searchD} className='formInput' action="">
                            <input type="text" placeholder='Search' />
                            <button type='submit'><img src={search} alt="" /></button>
                        </form>
                    </section>
                    <nav className='nav'>
                        <button onClick={showOptions} className='profileSettings'><img className='profilePhoto' src={photo} alt="" /></button>
                        <ul className='listaOptions' showi='hidde'>
                            <li>
                                <a href="/store">Inicio</a>
                            </li>
                            <li>
                                <a href="/store/profile">Profile</a>
                            </li>
                            <li>
                                <a href="/store/cart">Cart</a>
                            </li>
                            <li>
                                <a onClick={ListAction} href="">Log out</a>
                            </li>
                        </ul>
                    </nav>
                </header>

                {/* ------------------------------------------------------------------------------------------------------------------------------------------- */}

                <div className="itemContent">
                    <section className="imgContainer">
                        <div className="showPhotos">

                            <div className="showImage">
                                <img className='mainImageUser' src={mainPhoto} alt="" />
                            </div>

                            <div className="selectPhoto">
                                <ul className='listaImages'>
                                    {items.images.map((element, index) => {
                                        return (
                                            <li key={index} onClick={selectImage} className='photoItem'>
                                                <img className='images' src={element} alt="" />
                                            </li>
                                        )
                                    })}
                                </ul>
                            </div>

                        </div>

                        <div className="showInfo">


                            <section className="info">
                                <span className='nameItem'>{items.name}</span>
                                <span className='fabricantItem'>Fabricante: {items.fabricant}</span>
                                <div className="descriptionItem">
                                    <div className="eventDescription">
                                        <p className='descriptionSelector'>Description</p>
                                        <button onClick={showMoreDetails} className='showDescription'><img src={more} alt="" /></button>
                                    </div>
                                    <div className="descriptionData" showmore="false">
                                        <p>{items.description}</p>
                                    </div>
                                </div>
                            </section>


                            <section className='priceSend'>
                                <span className='price'>${items.price}</span>
                                <div className="send">
                                    <p>Envios gratis en productos a partir de <strong>$299</strong></p>
                                </div>
                                <div className="buttonsAction">
                                    <button onClick={cartProduct} className='cartItem btnAction'><img className='logoCart' src={cart} alt="" /></button>
                                    <button className='buyItem btnAction'><img className='logoBuy' src={buy} alt="" /></button>
                                </div>
                            </section>
                        </div>

                    </section>
                    <section className="moreProducts">

                    </section>
                </div>


            </div>
        </>
    )
}