import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";

import Dashboard from "./pages/Dashboard";
import LogInteraction from "./pages/LogInteraction";
import History from "./pages/History";


function App() {

return (

<BrowserRouter>

<Navbar/>

<Routes>

<Route path="/" element={<Dashboard/>}/>

<Route path="/log" element={<LogInteraction/>}/>

<Route path="/history" element={<History/>}/>

</Routes>

</BrowserRouter>

)

}

export default App;