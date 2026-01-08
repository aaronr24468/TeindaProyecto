import { useState } from 'react'
import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router'
//import { LoginState } from './login/login'
import { LoginState } from './login/Login'
import { RegisterUser } from './register/Register'
import { MainStore } from './store/mainStore'
import { ProfileInfo } from './Profile/profile'
import { SearchItem } from './SearchItem/searhItem'
import { FindItem } from './FindItem/FindItem'
import { AddProduct } from './addProduct/addProduct'
import { EditProduct } from './editProduct/editP'
import { CartShop } from './cart/cart'


function App() {

  return (
    <>
      <Routes>
        <Route path='/' element={<LoginState />}/>
        <Route path='/register' element={<RegisterUser />}/>
        <Route path='/store' element={<MainStore />}/>
        <Route path='/store/profile' element={<ProfileInfo />}/>
        <Route path='/store/:search' element={<SearchItem />}/>
        <Route path='/store/item/:id' element={<FindItem />}/>
        <Route path='/store/add/product' element={<AddProduct />}/>
        <Route path='/store/edit/product' element={<EditProduct />}/>
        <Route path='/store/cart' element={<CartShop />}/>
      </Routes>
    </>
  )
}

export default App
