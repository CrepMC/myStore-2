import React, { useState, useEffect } from "react";
import { Footer, Navbar } from "../../components";
import { Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { addCart } from '../redux/action';
import { toast } from 'react-hot-toast';
import './Products.css';

const Products = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const dispatch = useDispatch();

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch('/womenShoes.json');
        const data = await response.json();
        setProducts(data);
        setLoading(false);
      } catch (error) {
        console.error("Failed to fetch products:", error);
      }
    };

    fetchProducts();
  }, []);

  const addProduct = (product) => {
    dispatch(addCart(product));
    toast.success('Added to cart');
  };

  return (
    <>
      <Navbar />
      <div className='products-container'>
        <h1 className='products-title'>Products</h1>
        <hr />
        <div className='products-row'>
          {loading ? (
            <div>Loading...</div>
          ) : (
            products.map((product) => (
              <div
                key={product.id}
                className='product-col'>
                <div className='product-card'>
                  <img
                    className='product-card-img'
                    src={product.image}
                    alt={product.title}
                    height={200}
                    width={200}
                  />
                  <div className='product-card-body'>
                    <h5 className='product-card-title'>{product.title}</h5>
                    <p className='product-card-text'>{product.description.substring(0, 70)}...</p>
                    <p className='product-lead'>${product.price}</p>
                  </div>
                  <div className='product-card-body'>
                    <Link
                      to={'/product/' + product.id}
                      className='btn btn-dark product-button'>
                      Buy Now
                    </Link>
                    <button
                      className='btn btn-dark product-button'
                      onClick={() => addProduct(product)}>
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Products;