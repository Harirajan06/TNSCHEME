import React from 'react';
import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

const SchemeCard = ({ title, category, icon: Icon, benefit, delay, quickViewText }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay }}
      className="bg-white rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 border border-gray-100 overflow-hidden group cursor-pointer"
    >
      <div className="p-5 flex flex-col h-full">
        <div className="flex justify-between items-start mb-4">
          <div className="p-3 bg-blue-50 rounded-lg text-[#003366] group-hover:bg-[#003366] group-hover:text-white transition-colors">
            <Icon className="w-6 h-6" />
          </div>
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-[#2E7D32]">
            {benefit}
          </span>
        </div>
        
        <div className="mt-auto">
          <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2 block">{category}</span>
          <h3 className="text-lg font-bold text-gray-900 group-hover:text-[#003366] transition-colors leading-tight mb-4">
            {title}
          </h3>
          
          <button className="w-full flex items-center justify-between px-4 py-2 border border-gray-200 rounded-lg text-sm font-medium text-[#003366] hover:bg-[#F4F7F6] transition-colors group-hover:border-[#003366]">
            {quickViewText || 'Quick View'}
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default SchemeCard;
