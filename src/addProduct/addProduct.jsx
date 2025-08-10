import './addProduct.css';
import { useNavigate } from 'react-router';
import { useEffect } from 'react';

export const AddProduct = () => {
    const formData = new FormData();
    let flagImage = false;
    let navigate = useNavigate();

    const getPhotos = (event) => {
        console.log(event.target.files)
        for (let data of event.target.files) {
            formData.append(`image`, data)
        }
        flagImage = true
    }

    const getData = async (event) => {
        event.preventDefault();
        const form = event.target

        const data = {
            name: form[0].value,
            model: form[1].value,
            color: form[2].value,
            weight: form[3].value,
            price: form[4].value,
            category: form[5].value,
            fabricant: form[6].value,
            description: form[7].value
        }

        try {
            for (let key in data) {
                if (data[key] === "" || data[key] === " ") {
                    alert(`La casilla ${key} esta vacia`)
                    throw new Error("F");
                }
            }
            const indixProduct = await fetch('http://localhost:8080/v16/store/new/product', {
                method: 'put',
                headers: {
                    "Content-Type": 'Application/json',
                    "Authorization": `bearer ${localStorage.getItem('keyStore')}`
                },
                body: JSON.stringify(data)
            }).then((data) => data.json());
            if (flagImage === true) {
                const state = await fetch(`http://localhost:8080/v16/store/uplodImage/${indixProduct}`, {
                    method: 'post',
                    headers: {
                        "Authorization": `bearer ${localStorage.getItem('keyStore')}`,
                    },
                    body: formData
                }).then((data) => data.json())
                console.log(state)
            }
            navigate('/store/profile')
        } catch (error) {
            alert('Error al subir el producto')
        }
    }

    useEffect(() => {
        const key = localStorage.getItem('keyStore')
        if (key === null) {
            navigate('/'); //en caso de no tener la key, nos madara a la pantalla de login
        }
    }, [])

    return (
        <>
            <div className="containerAdd">
                <form onSubmit={getData} method='post' className='formInput' >
                    <section className='Data'>
                        <div className="mainData">
                            <input className='name' type="text" placeholder='Name' />
                            <input className='model' type="text" placeholder='Model' />
                            <input className='color' type="text" placeholder='Color' />
                            <input className='weight' type="text" placeholder='Weight' />
                            <input className='price' type="text" placeholder='1,500' />
                            <input className='category' type="text" placeholder='Laptop' />
                            <input className='fabricant' type="text" placeholder='Fabricant' />
                        </div>
                        <div className="description">
                            <textarea className='objectDescription' name="" id="" placeholder='Description'></textarea>
                        </div>
                    </section>
                    <section className='selectImages'>
                        <input onChange={getPhotos} className='imagesUpload' type="file" multiple />
                    </section>
                    <div className="btnSend">
                        <button className='uploadP' type='submit'>Upload Product</button>
                    </div>
                </form>
            </div>
        </>
    )
}