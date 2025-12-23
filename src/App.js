
import Header from "./components/Header";
import Filters from "./components/Filters";
import ProductCard from "./components/ProductCard";
import Footer from "./components/Footer";
import "./App.css";

function App() {
  // This array acts as your "Store" or Data Source
  const productStore = [
    {
      id: 1,
      name: "PPXOC MILKYWAY DRESS IN...",
      image: "https://img.sanishtech.com/u/80da8c257038b4e9e208b1dbf06a3626.png", // Replace with your image URL
      isLike: true
    },
    {
      id: 2,
      name: "PPXOC MILKYWAY DRESS IN...",
      image: "https://img.sanishtech.com/u/05f601aeb557d7af5155958a26f6317d.jpg",
      isLike: true
    },
    {
      id: 3,
      name: "PRODUCT NAME",
      image: "https://img.sanishtech.com/u/05d1cd77adf7329627cde60015a79fac.png",
      isLike: false
    },
    {
      id: 4,
      name: "PRODUCT NAME",
      image: "https://img.sanishtech.com/u/cb42f3b7e847d46c114bc12822be2e13.png",
      isLike: true
    },
    {
     id: 5,
      name: "PRODUCT NAME",
      image: "https://img.sanishtech.com/u/1550e25e6c83a19cc8ec9c452bd51bcb.png",
      isLike: true
    },
    {
     id: 6,
      name: "PRODUCT NAME",
      image: "https://img.sanishtech.com/u/0ab5e24edaea57e3b1be561239f582e5.png",
      isLike: true
    },
    {
     id: 7,
      name: "PRODUCT NAME",
      image: "https://img.sanishtech.com/u/9969f010f1126de4400c2877288e3fcb.png",
      isLike: true
    },
    {
     id: 8,
      name: "PRODUCT NAME",
      image: "https://img.sanishtech.com/u/bd17f1ecc0cb1524274447cc2b877c8c.png",
      isLike: true
    },

  ];

  return (
    <div className="app-wrapper">
      <Header/>
      <div className="toolbar">
        <div className="toolbar-left">
          <span>3425 ITEMS</span>
          <button className="hide-btn"><i className="fa-solid fa-chevron-left"></i> <u>HIDE FILTER</u></button>
        </div>
        <div className="toolbar-right">RECOMMENDED <i className="fa-solid fa-chevron-down"></i></div>
      </div>
    
      <Filters />
      
      <main className="product-grid">
       
        {productStore.map((item) => (
          <ProductCard key={item.id} product={item} />
        ))}
      </main>
      <Footer/>
    </div>
    
  );
}

export default App;
