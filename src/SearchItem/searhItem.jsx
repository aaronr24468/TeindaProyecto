import './searchItem.css';
import searchIcon from '../assets/search.svg'
import logo from '../assets/logo.jpg'
import { useNavigate, useParams } from 'react-router';
import { useCallback, useEffect, useState } from 'react';

export const SearchItem = ({ }) => {
    let navigate = useNavigate();
    const [items, setItem] = useState([]);
    const [photo, setPhoto] = useState()

    const { search } = useParams();

    window.addEventListener('popstate', () => { // se crea evento para detectar si el usuario le da a la pagina anterior o adelante para decirle que recarge la pagina
        window.location.reload(); //recargamos la pagina
    })

    const searchD = async (event) => {
        event.preventDefault();
        const data = event.target[0].value;
        if (data === '' || data === " ") {
            // si el input del usuario esta vacio o con espacios sin ningun caracter entra aqui y no hace nada
        } else {
            navigate(`/store/${data}`) //cambiamos el url con el nuevo elemento a buscar
            window.location.reload() //recargamos la pagina para que en el useEffect recargue toda la info con el nuevo url
        }
    }

    //aqui mostramos el popup para mostrarle las opciones al usuario
    const showOptions = () => {
        //mostrar lista de opciones
        const listaI = document.querySelector('.listaOptions').getAttribute('showI')
        if (listaI === 'hidde') {
            document.querySelector('.listaOptions').setAttribute('showI', 'show')
        } else {
            document.querySelector('.listaOptions').setAttribute('showI', 'hidde')
        }
    }

    //evento para hacer lo que el usuario elija del popup
    const ListAction = (event) => {
        // ir a inicio, prefil o hacer logout
        event.preventDefault();
        const list = event.target.innerText; // obtenemos el valor del tag
        if (list === "Log out") {
            localStorage.removeItem('keyStore'); //eliminamos el token para cerrar session
            navigate('/store')
        }
    }


    const openItem = (event) => {
        event.preventDefault();
        const idItem = event.target[0].value
        navigate(`/store/item/${idItem}`)
    }

    //usamos el hook useCallback para obtener toda la info
    const getInfo = useCallback(async () => {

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
        ///////////////////////////////////////////////////////////////////////////////////////
        ///////////////////codigo para conseguir la primera busqueda del usuario///////////////////////////

        // realizamos un fetch para pedir la informacion en base a lo que el usuario busque y la api filtra y nos entrega el resultado de busqueda
        const dataS = await fetch(`https://apitienda-fibr.onrender.com/v16/store/search/${search}`, {
            method: 'post',
            headers: {
                "Authorization": `bearer ${localStorage.getItem('keyStore')}`,
                "Content-Type": 'application/json'
            }
        }).then((data) => data.json());
        setItem(dataS)


        ///////////////////codigo para conseguir la primera busqueda del usuario///////////////////////////
    }, [])

    useEffect(() => {
        const key = localStorage.getItem('keyStore')
        if (key === null) {
            navigate('/'); //en caso de no tener la key, nos madara a la pantalla de login
        } else {
            getInfo(); //corremos el useCallback
            document.querySelector('.inputSearch').value = search //ponemos en el input el valor del url para que aparesca lo que buscamos en el input
        }
    }, [])


    return (
        <>
            <div className="mainContent">
                <header className='head'>
                    <img className='logo' src={logo} alt="" />
                    <section className='searchSection'>
                        <form onSubmit={searchD} className='formInput' action="">
                            <input className='inputSearch' type="text" placeholder='Search' />
                            <button type='submit'><img src={searchIcon} alt="" /></button>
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
                <main className='mainSearch'>
                    <div className="container">
                        <ul className='itemContainer'>
                            {items.map((element) => {
                                return (
                                    <li className='item' key={element.id}>
                                            <a className='submitItem' href={`http://localhost:5173/store/item/${element.id}`} method="post">
                                                <input className='itemId' type="hidden" value={element.id} />
                                                <div className='ItemContainerFind' type='submit'>
                                                    <img className='imgItem' src={element.images[0]} alt="" />
                                                    <section className='infoItem'>
                                                        <p className='text'>{element.name}</p>
                                                        <h4>${element.price}</h4>
                                                    </section>
                                                </div>
                                            </a>

                                        </li>
                                )
                            })}
                        </ul>
                    </div>
                </main>
            </div>
        </>
    )
}