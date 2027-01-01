// import { Route, Routes } from "react-router-dom";
// import Navbar from "./components/Navbar";
// import Home from "./pages/Home";
// import Login from "./pages/Login";
// import ProtectedRoute from "./components/ProtectedRoute";
// import Dashboard from "./pages/Dashboard";
// import Register from "./pages/Register";


// export default function App(){
//     return(
//         <>
//         <Routes>
//             <Route path="/" element={<Home />} />
//             <Route path="/login" element={<Login /> } />
//             <Route path="/register" element={<Register />} />
//             <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
//             {/* is my agr login ni a to dasboard py ni jana hum ny oper wrap kr diya hain es hum dosry route ko bi kr skty hain */}
//         </Routes>
//         </>
//     )
// }




import Aipractice from "./pages/AI_Practice";
export default function App(){
    return(
        <>
        <Aipractice />
        </>
    )
}