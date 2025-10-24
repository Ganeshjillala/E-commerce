import "./App.css";
import Navbar from "./Components/Navbar/navbar";
import { BrowserRouter,Routes,Route } from "react-router-dom";
import Shop from "./Pages/Shop";
import ShopCategory from "./Pages/ShopCategory";
import Product from "./Pages/Product";
import Cart from "./Pages/Cart";
import LoginSignup from "./Pages/LoginSignup";

function App() {
  return (
    <div>
     
        <Routes>
          <Route path= "/" element={<Shop/>}/>
          <Route path= "/Men" element={<ShopCategory category="Men"/>}/>
          <Route path= "/Women" element={<ShopCategory category="Women"/>}/>
          <Route path= "/kids" element={<ShopCategory category="kids"/>}/>
          <Route path ="/Product" element={<Product/>}>
            <Route path=':productId' element={<Product/>}/>
          </Route>
          <Route path="/cart" element={<Cart/>}/>
          <Route path="/login" element={<LoginSignup/>}/>  

        </Routes>
      
      <Navbar />
    </div>
  );
}

export default App;
