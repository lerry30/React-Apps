import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import SEOHead from '../components/SEOHead';

function Home() {
  return (
    <>
      <SEOHead
        title="Home - My SSR App"
        description="Welcome to my SSR React app with Vite"
        ogTitle="Home - My SSR App"
        ogDescription="Welcome to my SSR React app with Vite"
      />
      
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="max-w-2xl"
      >
        <h1 className="text-4xl font-bold text-gray-800 mb-4">
          Welcome to SSR React with Vite!
        </h1>
        <p className="text-gray-600 mb-6">
          This app features server-side rendering, SEO optimization with React Helmet,
          Tailwind CSS styling, and smooth animations with Framer Motion.
        </p>
        <Link 
          to="/about"
          className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
        >
          Learn More
        </Link>
      </motion.div>
    </>
  );
}

export default Home;