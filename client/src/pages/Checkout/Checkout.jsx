import React from 'react';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { Navbar, Footer } from '../../components';
import './Checkout.css';

const Checkout = () => {
  const state = useSelector((state) => state.handleCart);

  const calculateTotalPrice = () => {
    return state.reduce((total, item) => total + item.price * item.qty, 0);
  };

  const EmptyCart = () => {
    return (
      <>
        <Navbar />
        <div className='checkout-container'>
          <div className='checkout-row'>
            <div className='checkout-col'>
              <h4 className='checkout-title'>No item in Cart</h4>
              <Link to='/' className='btn btn-outline-dark checkout-link'>
                <i className='fa fa-arrow-left'></i> Continue Shopping
              </Link>
            </div>
          </div>
        </div>
        <Footer />
      </>
    );
  };

  const ShowCheckout = () => {
    return (
      <>
        <Navbar />
        <div className='checkout-container'>
          <div className='checkout-row'>
            <div className='checkout-col'>
              <h4 className='checkout-title'>Checkout</h4>
              <ul className='checkout-list'>
                {state.map((item) => (
                  <li key={item.id} className='checkout-list-item'>
                    <div className='checkout-item-row'>
                      <div className='checkout-item-col-img'>
                        <img
                          src={item.image}
                          alt={item.title}
                          style={{ height: '50px' }}
                        />
                      </div>
                      <div className='checkout-item-col-title'>
                        <h5>{item.title}</h5>
                      </div>
                      <div className='checkout-item-col-price'>
                        <h5>${item.price}</h5>
                      </div>
                      <div className='checkout-item-col-qty'>
                        <h5>Qty: {item.qty}</h5>
                      </div>
                      <div className='checkout-item-col-total'>
                        <h5>Total: ${item.price * item.qty}</h5>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
              <h5 className='total-price'>Total Price: ${calculateTotalPrice()}</h5>
              <Link to='/payment' className='btn btn-dark mt-3'>
                Proceed to Payment
              </Link>
            </div>
          </div>
        </div>
        <Footer />
      </>
    );
  };

  return <>{state.length > 0 ? <ShowCheckout /> : <EmptyCart />}</>;
};

export default Checkout;
