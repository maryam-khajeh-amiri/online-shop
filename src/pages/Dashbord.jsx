import img from "../assets/2.png"
import styles from "./dashbord.module.css"
import { useContext, useEffect } from "react"
import {  useState } from "react"
import { authUserContext } from "../hooks/AuthContext"
import axios from "axios"
import { userModalContext } from "../hooks/ModalContext"
import AddProduct from "../components/AddProduct"
import EditProduct from "../components/EditProduct"
import DeletedProduct from "../components/DeletedProduct"
import Paginate from "../components/Paginate"
import { MdEdit} from "react-icons/md"
import{ MdDelete} from "react-icons/md"
import {CiSearch} from "react-icons/ci"
import { CiLogout} from "react-icons/ci"
import {RotatingLines} from "react-loader-spinner"



function Dashbord() {
const[products,setProducts]=useState([])
const[loading,setLoading]=useState(false)
const[issending,setIssending]=useState(false)
const[errors,setErrors]=useState("")
const[currentPage,setCurrentPage]=useState(1)
const[limit,setLimit]=useState(10)
const[searchQuery,setSearchQuery]=useState("")
const[totalPage,setTotalPage]=useState(0)
const{token,logout}=useContext(authUserContext)
const{state,addModal,editModal,deleteModal}=useContext(userModalContext)


const searchHandler =(e)=>{
setSearchQuery(e.target.value)
setCurrentPage(1)
}




useEffect(()=>{
  // console.log(`l love you so so much ${searchQuery}`)
  setLoading(true)
  setIssending(true)
  
  
  axios.get(`http://localhost:3000/products?page=${currentPage}&limit=${limit}&search=${searchQuery}` ,{headers:{Authorization:`Bearer ${token}`}})
  .then((res)=>{
    console.log(res)
    console.log(res.data);
    
    setProducts(res.data.data)
     setTotalPage(res.data.totalPages)
    setLoading(false)
    setIssending(false)
  })
  .catch((err)=>{
    console.log(err)
    setLoading(false)
    setIssending(false)
    setErrors(err.message)
    
    
  })

},[token,currentPage,searchQuery])

const filteredProduct=products.filter((product)=>
  product.name.toLowerCase().includes(searchQuery.toLocaleLowerCase())
 
)





const updateProductId=(updateProduct)=>{
setProducts((prev)=>prev.map((item)=>item.id===updateProduct.id ?updateProduct :item))
}

const deletedProductId=(deleteProduct)=>{
 setProducts((prev)=>prev.filter(item=>item.id !== deleteProduct.id))
}





  return (
    <>
  {loading ? (<RotatingLines/>):<div>  {state.isshow  && state.modalType==='add' && <AddProduct />}
  {state.isshow && state.modalType==="edit" && <EditProduct  updateProductId={updateProductId}/>}
  {state.isshow && state.modalType==="deleted" && <DeletedProduct  deletedProductId={deletedProductId}/>}
    <div >
      <div  className={styles.dashbord_search}>

       <CiLogout className={styles.logout}    onClick={logout}/> 
       <input type="text" placeholder="جستجوی کالا"  value={searchQuery} onChange={searchHandler}/>
       <CiSearch   className={styles.searchIcon}/>
      </div>
      <div  className={styles.dashbord}>

        <div className={styles.dashbord_manage}>
         <h3>مدیریت کالا</h3>
        <img src={img} alt="مدیریت کالا" />
        </div>
      
        <button  onClick={()=>addModal()}>افزودن محصول</button>
      </div>
      <div className={styles.dashbord_table}>
        <table>
          <thead >
            <tr>
              <th>نام کالا</th>
              <th>موجودی</th>
              <th>قیمت</th>
              <th>شناسه کالا</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {filteredProduct.map((product)=>
             <tr key={product.id}>
              <td>{product.name}</td>
              <td>{product.quantity}</td>
              <td>{product.price}</td>
              <td>{product.id}</td>
              <td><button onClick={()=>editModal(product)}><MdEdit className={styles.editlogo} /></button>
              <button onClick={()=>deleteModal(product)}><MdDelete className={styles.deletelogo} /></button>
              
              </td>
              
            </tr>
            )}
           
          </tbody>
        </table>
      </div>
      <div>

    <Paginate currentPage={currentPage}  setCurrentPage={setCurrentPage} totalPage={totalPage}  setTotalPage={setTotalPage}   />
      </div>
    </div>   </div>
  }
    </>
  )
}

export default Dashbord