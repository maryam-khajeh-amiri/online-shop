import { useContext } from "react"
import { authUserContext } from "../hooks/AuthContext"
import LogIn from "../pages/LogIn"
import { Navigate } from "react-router-dom"




function ProtectedRoute({children}) {
 const{isLogin}=useContext(authUserContext)
 if(!isLogin){
  return <Navigate to="/login" replace/>
 }



  return (
   <div>{children}</div>
  )
}

export default ProtectedRoute