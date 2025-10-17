import React from 'react';
import { Link } from 'react-router';
import ProductCard from '../components/ProductCard';
import useProducts from '../hooks/useProducts';
import LoadingSpinner from '../components/LoadingSpinner';

const Home = () => {
    
    const {products, loading} = useProducts();
    const featuredProducts = products.slice(0, 6);

    return (
        <div>
            <LoadingSpinner count='16'/>
            <div className='flex justify-between py-5 items-center'>
                <h1 className='text-3xl font-semibold'>Featured Products</h1>
                <Link className='btn btn-outline' to='/products'>See All Products</Link>
            </div>
            {
                loading ? <LoadingSpinner/> : 
                <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
                {
                    
                    featuredProducts.map(product=> <ProductCard key={product.id} product={product}></ProductCard> )
                }
            </div>
            }
        </div>
    );
};

export default Home;