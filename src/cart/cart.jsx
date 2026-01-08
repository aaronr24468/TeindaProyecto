import { useCallback, useEffect, useState } from 'react'
import './cart.css';
import { useNavigate } from 'react-router';
import buy from '../assets/buy.svg'

export const CartShop = ({ }) => {
    const [items, setItems] = useState([]);
    const [total, setTotal] = useState('')
    const navigate = useNavigate();

    const deteleItem = async (event) => {
        event.preventDefault();
        const indexItem = event.target[0].value
        console.log(indexItem)

        const userData = await fetch('https://apitienda-fibr.onrender.com/v16/store/getUser/photo', {
            method: 'get',
            headers: {
                'Content-Type': 'Application/json',
                "Authorization": `bearer ${localStorage.getItem('keyStore')}`
            }
        }).then((data) => data.json())
        const idUser = userData[0].user.id;

        const response  = await fetch('https://apitienda-fibr.onrender.com/v16/store/deleteCartList',{
            method: 'post',
            headers: {
                "Content-Type":"Application/json",
                "Authorization": `bearer ${localStorage.getItem('keyStore')}`
            },
            body: JSON.stringify({idUser, indexItem})
        }).then((data) => data.json())

        console.log(response)
        if(response === "S"){
            getCartItems();
            //window.location.reload();
        }else{
            alert("Error al eliminar el producto")
        }
    }

    const getCartItems = useCallback(async () => {
        try {
            const userData = await fetch('https://apitienda-fibr.onrender.com/v16/store/getUser/photo', {
                method: 'get',
                headers: {
                    'Content-Type': 'Application/json',
                    "Authorization": `bearer ${localStorage.getItem('keyStore')}`
                }
            }).then((data) => data.json())
            const idUser = userData[0].user.id;

            const cartP = await fetch('https://apitienda-fibr.onrender.com/v16/store/getCart', {
                method: 'post',
                headers: {
                    'Content-Type': 'Application/json',
                    "Authorization": `bearer ${localStorage.getItem('keyStore')}`
                },
                body: JSON.stringify({ idUser })
            }).then((data) => data.json());
            //console.log(cartP);
            setItems(cartP)
            let sumT = 0;
            cartP.map((element) => {
                sumT += Number(element.price.replace(',', ''))
            })
            setTotal(sumT)


        } catch (e) {

        }
    }, [])

    useEffect(() => {
        const key = localStorage.getItem('keyStore');
        if (key === null) {
            navigate('/')
        } else {
            getCartItems();
        }
    }, [])
    
    return (
        <>
            <div className="mainContainerCart">
                <div className="allProducts">
                    <ul className='containerCart'>
                        {items.map((element, index) => {
                            return (
                                <li className='itemC' key={index}>
                                    <form onSubmit={deteleItem} className='itemContainer' method="post">
                                        <input className='indexItem' type="hidden" defaultValue={element.id} />
                                        <div className="imageC">
                                            <img src={element.images[0]} alt="" />
                                        </div>
                                        <div className="info">
                                            <span>{element.name}</span>
                                            <span><strong>Precio:</strong> ${element.price}</span>
                                        </div>
                                        <div className="buttonsAction">
                                            <button type='submit'>Delete</button>
                                        </div>
                                    </form>
                                </li>
                            )
                        })}
                    </ul>
                </div>
                <div className="totalProducts">
                    <div className="totalP">
                        <span className='priceTotal'>Total: <strong>${total.toLocaleString('es-MX')}</strong></span>
                        <p>Los productos estan ligados a garantias por parte de la pagina, cualquier problema con la misma favor
                            de crear una disputa para en caso de que se necesite devolucion, se realice lo que corresponda
                        </p>

                    </div>
                    <div className="buyBtn">
                        <button><img src={buy} alt="" /></button>
                    </div>
                </div>
            </div>
        </>
    )
}