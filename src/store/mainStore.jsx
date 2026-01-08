import './mainStore.css';
import search from '../assets/search.svg'
import logo from '../assets/logo.jpg'
import { useNavigate } from 'react-router';
import { useCallback, useEffect, useState } from 'react';
import laptop from '../assets/laptop.jpg'
import consoles from '../assets/consoles.png'
import tv from '../assets/tv.png'
import monitor from '../assets/monitor.avif'
import teclado from '../assets/teclado.webp'
import headphones from '../assets/headphones.webp'
import noImage from '../assets/No_image.jpg'

export const MainStore = ({}) =>{
    let navigate = useNavigate();
    const[items, setItem] = useState([]);
    const[photo, setPhoto] = useState(null)
    //console.log(photo)

    const searchD = (event) =>{
        event.preventDefault();
        const data = event.target[0].value
        if(data === '' || data === " "){

        }else{
            navigate(`/store/${data}`)
        }
        
    }

    const showOptions = () =>{
        const listaI = document.querySelector('.listaOptions').getAttribute('showi')
        if(listaI === 'hidde'){
            document.querySelector('.listaOptions').setAttribute('showi','show')
        }else{
            document.querySelector('.listaOptions').setAttribute('showi','hidde')
        }
    }

    const ListAction = (event) =>{
        event.preventDefault();
        const list = event.target.innerText;
        if(list === "Log out"){
            localStorage.removeItem('keyStore');
            navigate('/')       
        }
    }


    const slider = (event) =>{
        const btn = event.target;
        const position = btn.id === 'left'? -1:1;
        const ancho = document.querySelector('.itemsContainer').clientWidth * position;
        document.querySelector('.itemsContainer').scrollBy({left: ancho, behavior: 'smooth'})
    }

    const openItem = (event) =>{
        event.preventDefault();
        const idItem = event.target[0].value
        navigate(`/store/item/${idItem}`)
    }


    const sliderItems = useCallback(async() =>{
        try {

            const items = await fetch('https://apitienda-fibr.onrender.com/v16/store/sliderItems',{
                method: 'get',
                headers: {
                    "Authorization": `bearer ${localStorage.getItem('keyStore')}`,
                    "Content-Type": 'application/json'
                }
            }).then((data) => data.json())
            setItem(items)

            const userPhoto = await fetch('https://apitienda-fibr.onrender.com/v16/store/getUser/photo',{
                method: "get",
                headers: {
                    "Authorization": `bearer ${localStorage.getItem('keyStore')}`,
                    "Content-Type": 'application/json'
                }
            }).then((data) =>data.json())
            userPhoto.length === 1? setPhoto(userPhoto[0].profilePhoto): '';

        } catch (e) {
            
        }
    },[])

    useEffect(() => {
        const key = localStorage.getItem('keyStore')
        if (key === null) {
            navigate('/')
        }else{
            sliderItems();
        }
    }, [])

    return(
        <>
            <div className="mainContent">
                <header className='head'>
                    <img className='logo' src={logo} alt="" />
                    <section className='searchSection'>
                        <form onSubmit={searchD} className='formInput' action="">
                            <input type="text" placeholder='Search'/>
                            <button type='submit'><img src={search} alt="" /></button>
                        </form>
                    </section>
                    <nav className='nav'>
                        <button onClick={showOptions} className='profileSettings'><img className='profilePhoto' src={photo} alt="" /></button>
                        <ul className='listaOptions' showi='hidde'>
                            <li>
                                <a href='/store' >Inicio</a>
                            </li>
                            <li>
                                <a href='/store/profile' >Profile</a>
                            </li>
                            <li>
                                <a href="/store/cart">Cart</a>
                            </li>
                            <li>
                                <a onClick={ListAction} >Log out</a>
                            </li>

                        </ul>
                    </nav>
                </header>
                <main className='main'>

                    <section className="sliderContainer">
                        <div className="boxSlider">
                            <button onClick={slider} className='btnS left' id='left'></button>
                            <button onClick={slider} className='btnS right'></button>
                            <ul className="itemsContainer">
                                {items.map((element) =>{
                                    return(
                                        <li className='listSlider' key={element.id}>
                                            <a  href={`http://localhost:5173/store/item/${element.id}`} className='item' method='post'>
                                                <input className='itemId' type="hidden" value={element.id}/>
                                                <button className='btnSearch' type='submit'>
                                                    <img src={element.images[0]} alt="" />
                                                </button>
                                            </a>
                                        </li>
                                    )
                                })}
                            </ul>
                        </div>
                    </section>

                    <section className="catergories">
                        <div className="optionsContainer">
                            <ul className='categoriList'>
                                <li  className='list'>
                                    <button className='selectCat' href="#">
                                        <a href="http://localhost:5173/store/Laptop">
                                            <label className='nameItem' htmlFor="">Laptops</label>
                                            <img className='imgItem' src={laptop} alt="" />
                                        </a>
                                    </button>
                                </li>
                                <li  className='list'>
                                    <button className='selectCat' href="#">
                                        <a href="http://localhost:5173/store/Consoles">
                                            <label className='nameItem' htmlFor="">Consoles</label>
                                            <img className='imgItem' src={consoles} alt="" />
                                        </a>
                                    </button>
                                </li>
                                <li  className='list'>
                                    <button className='selectCat' href="#">
                                        <a href="http://localhost:5173/store/Tv">
                                            <label className='nameItem' htmlFor="">Tv</label>
                                            <img className='imgItem' src={tv} alt="" />
                                        </a>
                                    </button>
                                </li>
                                <li  className='list'>
                                    <button className='selectCat' href="#">
                                        <a href="http://localhost:5173/store/Monitors">
                                            <label className='nameItem' htmlFor="">Monitors</label>
                                            <img className='imgItem' src={monitor} alt="" />
                                        </a>
                                    </button>
                                </li>
                                <li  className='list'>
                                    <button className='selectCat' href="#">
                                        <a href="http://localhost:5173/store/Keyboard">
                                            <label className='nameItem' htmlFor="">Keyboard</label>
                                            <img className='imgItem' src={teclado} alt="" />
                                        </a>
                                    </button>
                                </li>
                                <li  className='list'>
                                    <button className='selectCat' href="#">
                                        <a href="http://localhost:5173/store/Headphones" >
                                            <label className='nameItem' htmlFor="">Headphones</label>
                                            <img className='imgItem' src={headphones} alt="" />
                                        </a>
                                    </button>
                                </li>
                                
                            </ul>
                        </div>
                    </section>

                </main>
            </div>
        </>
    )
}