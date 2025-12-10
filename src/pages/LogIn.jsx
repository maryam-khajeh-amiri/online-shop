import { toast } from "react-toastify"
import styles from "./login.module.css"
import { RotatingLines } from "react-loader-spinner"
import img from "../assets/1.png"
import {  useState } from "react"
import axios from "axios"
import { useNavigate } from "react-router-dom"
import { useContext } from "react"
import { authUserContext } from "../hooks/AuthContext"
// import { useProductForm } from "../helpers/code"
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";





function LogIn() {
  const navigate=useNavigate()
  const{login}=useContext(authUserContext)
 
 const[loading,setLoading]=useState(false)
const[issending,setIssending]=useState(false)
//  const { register, handleSubmit, formState: { errors } } = useProductForm();




 
 const schema=yup.object().shape({
username: yup.string().required("نام را وارد کنید"),
password: yup.string().min(6,"رمز حداقل می بایست 6 کاراکتر باشد").required(),
 })
 const{register, handleSubmit,formState: { errors }}=useForm({
  resolver:yupResolver(schema)
 })



const onsubmit=(data)=>{

axios.post('http://localhost:3000/auth/login' , data)
  .then((res)=>{
    console.log(res);
    login(res.data.token)
    navigate("/dashbord")
    
     toast.success("ورود با موفقیت انجام شد")
    setLoading(false)
    setIssending(false)
    
  })
  .catch((err)=>{
    console.log(err);
    setLoading(false)
    setIssending(false)
    if(err.response && err.response.data){
      toast.error(err.response.data.message)
    }
    
  })

}




  return (
     <>
       <h1>بوت کمپ بوتواستارت </h1>
       {loading? <RotatingLines />:    <div className={styles.login} > 
       <div >
           <img src={img} alt="بوتواستارت" />
        <h1>فرم ورود</h1>
           <form  onSubmit={handleSubmit(onsubmit)}>
           <input type="text" placeholder="نام کاربری"  {...register("username")}/>
           {errors.username && <p>{errors.username.message}</p>}

           <input type="password" placeholder="رمز عبور"   {...register("password")} />
           {errors.password && <p>{errors.password.message}</p>}

           <button type="submit"  disabled={issending}>ورود</button>
           </form> 
           
           <p>ایجاد حساب کاربری!</p>

       </div>
       </div>

}
    
       </>
  )
}

export default LogIn


