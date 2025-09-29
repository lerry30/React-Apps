import React from 'react';
import { Outlet } from 'react-router-dom';
import { motion } from 'framer-motion';

function App() {
  return (
    <motion.div 
      className="min-h-screen bg-gray-100"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <nav className="bg-blue-600 text-white p-4">
        <div className="container mx-auto">
          <h1 className="text-2xl font-bold">My SSR App</h1>
        </div>
      </nav>
      <main className="container mx-auto p-4">
        <Outlet />
      </main>
    </motion.div>
  );
}

export default App;