import React, { useContext, useEffect, useState } from 'react'
import img from "../assets/3.png"
import styles from "./deleteproduct.module.css"
import { userModalContext } from '../hooks/ModalContext'
import {useForm} from "react-hook-form"
import { authUserContext } from '../hooks/AuthContext'
import axios from 'axios'
import { toast } from "react-toastify"


function DeletedProduct({deletedProductId}) {

   const{closeModal,state}=useContext(userModalContext)
   const{token}=useContext(authUserContext)
 
   const{handleSubmit}=useForm({})

   const onsubmit=()=>{
axios.delete(`http://localhost:3000/products/${state.payload.id}`  ,{headers:{Authorization:`Bearer ${token}`}})
   .then((res)=>{
    console.log(res);
    deletedProductId(state.payload)
    closeModal()
     toast.success(" حذف با موفقیت انجام شد")
    
    
   }
 
   )
   .catch((err)=>console.log(err)
   )
   }

  return (
    <div className={styles.modalContainer} >
    <div className={styles.overlay}  onClick={closeModal}></div>
    <div className={styles.delete}>
      <img  src={img} alt='delete_item' />
      <p>آیا از حذف این محصول مطمئنید؟</p>
      <div>
        <form onSubmit={handleSubmit(onsubmit)}>
        <button type='submit' className={styles.deletedButton} >حذف</button>
        <button onClick={closeModal}>لغو</button>
        </form>
      </div>
      
    </div>
    </div>
  )
}

export default DeletedProduct