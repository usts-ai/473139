import React from 'react';
import { motion } from 'framer-motion';

interface ChartCardProps {
  data: {
    leads: number[];
    conversions: number[];
    months: string[];
  };
}

const ChartCard: React.FC<ChartCardProps> = ({ data }) => {

  const maxValue = Math.max(...data.leads, ...data.conversions);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className="bg-white rounded-2xl shadow-xl p-6 md:p-8"
    >
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Évolution des performances</h2>
        <p className="text-gray-600">Leads et conversions sur 7 mois</p>
      </div>

      <div className="relative h-64 md:h-80">
        <div className="absolute inset-0 flex items-end justify-between gap-2">
          {data.leads.map((lead, index) => {
            const leadHeight = (lead / maxValue) * 100;
            const conversionHeight = (data.conversions[index] / maxValue) * 100;
            
            return (
              <div key={index} className="flex-1 flex items-end justify-center gap-1">
                <motion.div
                  initial={{ height: 0 }}
                  animate={{ height: `${leadHeight}%` }}
                  transition={{ duration: 0.8, delay: index * 0.1, ease: 'easeOut' }}
                  className="w-full bg-gradient-to-t from-blue-600 to-blue-400 rounded-t-lg relative group cursor-pointer"
                >
                  <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-gray-800 text-white text-xs px-2 py-1 rounded whitespace-nowrap">
                    {lead} leads
                  </div>
                </motion.div>
                <motion.div
                  initial={{ height: 0 }}
                  animate={{ height: `${conversionHeight}%` }}
                  transition={{ duration: 0.8, delay: index * 0.1 + 0.2, ease: 'easeOut' }}
                  className="w-full bg-gradient-to-t from-purple-600 to-purple-400 rounded-t-lg relative group cursor-pointer"
                >
                  <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-gray-800 text-white text-xs px-2 py-1 rounded whitespace-nowrap">
                    {data.conversions[index]} conversions
                  </div>
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="flex items-center justify-center gap-6 mt-6">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded bg-gradient-to-r from-blue-600 to-blue-400" />
          <span className="text-sm text-gray-600">Leads</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded bg-gradient-to-r from-purple-600 to-purple-400" />
          <span className="text-sm text-gray-600">Conversions</span>
        </div>
      </div>

      <div className="flex justify-between mt-4 text-xs text-gray-500">
        {data.months.map((month, index) => (
          <span key={index} className="flex-1 text-center">
            {month}
          </span>
        ))}
      </div>
    </motion.div>
  );
};

export default ChartCard;
