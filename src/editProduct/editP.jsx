import './editP.css';
import search from '../assets/search.svg'
import { useCallback, useEffect, useState } from 'react';
import { useNavigate } from 'react-router';


export const EditProduct = () => {
    const [data, setData] = useState([])
    const [product, setProduct] = useState([])
    let navigate = useNavigate();
    //console.log(product)

    const editSubmit = async (event) => {
        event.preventDefault();
        console.log(event.target)
        const id = event.target[10].value
        const data = {
            name: event.target[0].value,
            model: event.target[1].value,
            color: event.target[2].value,
            weight: event.target[3].value,
            price: event.target[4].value,
            category: event.target[5].value,
            fabricant: event.target[6].value,
            description: event.target[7].value
        }
        try {
            const response = await fetch(`https://apitienda-fibr.onrender.com/v16/store/edit/${id}`, {
                method: 'post',
                headers: {
                    "Authorization": `bearer ${localStorage.getItem('keyStore')}`,
                    "Content-Type": "Application/json"
                },
                body: JSON.stringify(data)
            }).then((res) => res.json());

            console.log(response)
            if (response === "S") {
                alert('Se actualizo con exito')
            } else if(response === "F"){
                throw new Error("Error al actualizar informacion");
            }
        } catch (error) {
            console.log(error)
        }
    }

    const searchP = async (event) => {
        event.preventDefault();
        const id = event.target[0].value;
        let newItems;
        if (id === "" || id === " ") {
            newItems = data.filter((element) => {
                return (element)
            })
        } else {
            newItems = data.filter((element) => {
                //console.log(element)
                return (element.id === Number(id))
            })
        }
        setProduct([]) //limpiamos el useState
        setTimeout(() =>{
            setProduct(newItems) //ponemos un delay para actualizar el useState y no tenga error al mostrar la informacion
        },50)
        
    }

    window.addEventListener('scroll', () => {
        const height = window.scrollY
        //console.log(height)
        if (height > 350) {
            document.querySelector('.headerContainer').setAttribute('scrollE', true)
        } else if (height < 250) {
            document.querySelector('.headerContainer').setAttribute('scrollE', false)
        }
    })

    const allProducts = useCallback(async () => {
        try {
            const products = await fetch('https://apitienda-fibr.onrender.com/v16/store', {
                method: 'get',
                headers: {
                    'Authorization': `bearer ${localStorage.getItem('keyStore')}`,
                    'Content-Type': 'Application/json'
                }
            }).then((data) => data.json())
            //console.log(products)
            setData(products)
            setProduct(products)
        } catch (e) {
            console.error(e)
        }
    }, [])

    useEffect(() => {
        const key = localStorage.getItem('keyStore')
        if (key === null) {
            navigate('/'); //en caso de no tener la key, nos madara a la pantalla de login
        } else {
            allProducts();
        }
    }, [])

    return (
        <>
            <div className="mainContainer">
                <header className='searchId'>
                    <div className="headerContainer">
                        <form onSubmit={searchP} method='post' className='formData'>
                            <div className="inputContainer">
                                <label htmlFor="inputId">Busca por ID:</label>
                                <input type="text" id='inputId' placeholder='Search' />
                            </div>
                            <button type='submit'><img src={search} alt="" /></button>
                        </form>
                    </div>
                </header>
                <main className='containerProducts'>
                    {product.map((element, index) => {
                        return (
                            <section className='containerP' key={index}>
                                <form onSubmit={editSubmit} method='post' className='formGD'>
                                    <div className="sectionData">
                                        <div className="photo">
                                            <img src={element.images[0]} alt="" />
                                        </div>
                                        <div className="inputs">
                                            <input className='name' type="text" placeholder='Name' defaultValue={element.name} />
                                            <input className='model' type="text" placeholder='Model' defaultValue={element.model} />
                                            <input className='color' type="text" placeholder='Color' defaultValue={element.color} />
                                            <input className='weight' type="text" placeholder='Weight' defaultValue={element.weight} />
                                            <input className='price' type="text" placeholder='1,500' defaultValue={element.price} />
                                            <input className='category' type="text" placeholder='Laptop' defaultValue={element.category} />
                                            <input className='fabricant' type="text" placeholder='Fabricant' defaultValue={element.fabricant} />
                                        </div>
                                    </div>
                                    <div className="textPhotos">
                                        <div className="sectionDescription">
                                            <textarea name="" id="" defaultValue={element.description}></textarea >
                                        </div>
                                        <div className="photosSection">
                                            <div className="sliderPhotos">
                                                <button className='left btnSlider' id='left'></button>
                                                <button className='right btnSlider'></button>
                                                <div className="photosSection">
                                                    {element.images.map((element, index) => {
                                                        return (
                                                            <img key={index} src={element} alt="" />
                                                        )
                                                    })}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="btnEnter">
                                        <input type="text" id='identificator' defaultValue={element.id} />
                                        <button type='submit'>Save Changed</button>
                                    </div>

                                </form>
                            </section>
                        )
                    })}
                </main>
            </div>
        </>
    )
}