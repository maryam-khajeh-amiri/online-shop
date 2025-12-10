import {BrowserRouter ,Routes,Route} from "react-router-dom"
import Dashbord from "./pages/Dashbord"
import LogIn from "./pages/LogIn"
import Register from "./pages/Register"
// import Context from "./hooks/Context"
import "./app.css"
import ModalContext from "./hooks/ModalContext"
import ProtectedRoute from "./components/ProtectedRoute"
import AuthContext from "./hooks/AuthContext"
import 'react-toastify/dist/ReactToastify.css'
import {ToastContainer} from "react-toastify"


function App() {


  return (
    <>
    <ToastContainer  position="top-right" // موقعیت نمایش
        autoClose={3000}     // بسته شدن خودکار بعد از 3 ثانیه
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover />
      <AuthContext>
      <ModalContext>
        <BrowserRouter>
     
     <Routes>
      <Route  path="/"  element={<Register />}/>
      <Route  path="login"  element={<LogIn />}/>
      <Route  path="dashbord"  element={<ProtectedRoute><Dashbord /></ProtectedRoute>}/>
     </Routes >
    
     </BrowserRouter>
     </ModalContext>
    </AuthContext>
    </>
  )
}

export default App
