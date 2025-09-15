import React, { useEffect, useState } from "react";
import Skeleton from "react-loading-skeleton";
import { Link, useParams, useNavigate } from "react-router-dom";
import Marquee from "react-fast-marquee";
import { useDispatch } from "react-redux";
import { addCart } from "../redux/action";
import { doc, updateDoc, arrayUnion } from "firebase/firestore";
import { db, auth } from "../firebase/firebase-config";
import { Footer, Navbar } from "../../components";
import "./Product.css";

const Product = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [similarProducts, setSimilarProducts] = useState([]);
  const [loading, setLoading] = useState(true); // Set loading to true initially
  const [loading2, setLoading2] = useState(true); // Set loading2 to true initially
  const navigate = useNavigate();

  const dispatch = useDispatch();

  const addProduct = async (product) => {
    dispatch(addCart(product));

    const user = auth.currentUser;
    if (user) {
      const userDoc = doc(db, "users", user.uid);
      await updateDoc(userDoc, {
        cart: arrayUnion(product.id)
      });
    }
  };

  useEffect(() => {
    const fetchProduct = async () => {
      const response = await fetch("/womenShoes.json");
      const products = await response.json();
      const foundProduct = products.find((p) => p.id === id);
      setProduct(foundProduct);
      setLoading(false);

      // Fetch similar products
      const similarProducts = products.filter((p) => p.category === foundProduct.category && p.id !== foundProduct.id);
      setSimilarProducts(similarProducts);
      setLoading2(false);
    };

    fetchProduct();
  }, [id]);

  const handleBuy = () => {
    addProduct(product);
    navigate("/checkout");
  };

  const Loading = () => {
    return (
      <div className="product-container">
        <div className="product-row">
          <div className="product-col-img">
            <Skeleton height={400} width={400} />
          </div>
          <div className="product-col-details">
            <Skeleton height={30} width={250} />
            <Skeleton height={90} />
            <Skeleton height={40} width={70} />
            <Skeleton height={50} width={110} />
            <Skeleton height={120} />
            <Skeleton height={40} width={110} inline={true} />
            <Skeleton className="product-button-margin" height={40} width={110} />
          </div>
        </div>
      </div>
    );
  };

  const ShowProduct = () => {
    if (!product) return null;

    return (
      <div className='product-container'>
        <div className='product-row'>
          <div className='product-col-img'>
            <img
              className='product-img'
              src={product.image}
              alt={product.title}
              width='300px'
              height='300px'
            />
          </div>
          <div className='product-col-details'>
            <h4 className='product-category'>{product.category}</h4>
            <h1 className='product-title'>{product.title}</h1>
            <p className='product-lead'>
              {product.rating && product.rating.rate}{' '}
              <i className='fa fa-star'></i>
              <i className='fa fa-star'></i>
              <i className='fa fa-star'></i>
              <i className='fa fa-star'></i>
              <i className='fa fa-star'></i>
            </p>
            <h3 className='product-price'>${product.price}</h3>
            <p className='product-lead'>{product.description}</p>
            <button
              className='btn btn-outline-dark'
              onClick={() => addProduct(product)}>
              Add to Cart
            </button>
            <button className='btn btn-dark product-button-margin' onClick={handleBuy}>
              Buy
            </button>
            <Link to='/cart' className='btn btn-dark product-button-margin'>
              Go to Cart
            </Link>
          </div>
        </div>
      </div>
    );
  };

  const Loading2 = () => {
    return (
      <div className="similar-products-container">
        <div className="similar-products-flex">
          {[...Array(4)].map((_, index) => (
            <div className="similar-product-card" key={index}>
              <Skeleton height={400} width={250} />
            </div>
          ))}
        </div>
      </div>
    );
  };

  const ShowSimilarProduct = () => {
    return (
      <div className="similar-products-container">
        <div className="similar-products-flex">
          {similarProducts.map((item) => (
            <div key={item.id} className="similar-product-card">
              <img
                className="similar-product-img"
                src={item.image}
                alt="Card"
                height={200}
                width={200}
              />
              <div className="similar-product-body">
                <h5 className="similar-product-title">
                  {item.title}
                </h5>
              </div>
              <div className="similar-product-body">
                <Link to={"/product/" + item.id} className="btn btn-dark similar-product-button">
                  Buy Now
                </Link>
                <button
                  className="btn btn-dark similar-product-button"
                  onClick={() => addProduct(item)}
                >
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  const ProductPage = () => {
    return (
      <>
        <Navbar />
        <div className="product-container">
          <div className="product-row">{loading ? <Loading /> : <ShowProduct />}</div>
          <div className="similar-products-container">
            <div className="desktop-only">
              <h2>You may also Like</h2>
              <Marquee pauseOnHover={true} pauseOnClick={true} speed={50}>
                {loading2 ? <Loading2 /> : <ShowSimilarProduct />}
              </Marquee>
            </div>
          </div>
        </div>
        <Footer />
      </>
    );
  };

  return <ProductPage />;
};

export default Product;
