import { useEffect, useState } from "react";
import ProductCard from "./ProductCard";


function App() {
  const[products, setProducts] =
  useState([]);

  const [name,setName] = useState("");
  const [price, setPrice] = useState("");

  useEffect(() => {

    fetch("http://localhost:5000/api/products")
    .then((res) => {
      console.log("Status:", res.status);
      return res.json();
    })
    .then((data) => {
      console.log("Data:",data);
      setProducts(data);
    })
    .catch((err) => {
      console.log("ERROR:",err);
      alert("Fetch Failed");
    });
  }, []);

  const addProduct = async () => {
    console.log("Button Clicked")
  try {
    const res = await fetch("http://localhost:5000/api/products", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name,
        price: Number(price),
      }),
    });

    const data = await res.json();

    setProducts([...products, data]);
    setName("");
    setPrice("");
  } catch (err) {
    console.log(err);
  }
};

  return(
    <div className="container">
      <h1 className="tittle"> MERN Product Dashboard</h1>
      <p className="subtitle">Total Products:{ products.length} </p>

      <div className="form">
        <input
        type="text"
        placeholder="Product Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        />
        <input
        type="text"
        placeholder="Price"
        value={price}
        onChange={(e) => setPrice(e.target.value)}
        />
        <button onClick={addProduct}>
          Add Product
        </button>
        </div>

     <div className="products">
       {products.map((product) => (
        <ProductCard
        key={product._id}
        name={product.name}
        price={product.price}
        />
       ))}
      </div>
    </div>
  );
}

export default App;

