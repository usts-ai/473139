import React from 'react';
import { motion } from 'framer-motion';

interface Activity {
  id: number;
  type: string;
  message: string;
  time: string;
  icon: string;
}

interface ActivityFeedProps {
  activities: Activity[];
}

const ActivityFeed: React.FC<ActivityFeedProps> = ({ activities }) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className="bg-white rounded-2xl shadow-xl p-6 md:p-8 h-full"
    >
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Activité récente</h2>
        <p className="text-gray-600 text-sm">Dernières actions sur la plateforme</p>
      </div>

      <div className="space-y-4">
        {activities.map((activity, index) => (
          <motion.div
            key={activity.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
            whileHover={{ x: 5 }}
            className="flex items-start gap-4 p-4 rounded-xl bg-gradient-to-r from-gray-50 to-blue-50 hover:shadow-md transition-shadow cursor-pointer group"
          >
            <motion.div
              whileHover={{ rotate: 360, scale: 1.2 }}
              transition={{ duration: 0.5 }}
              className="text-2xl flex-shrink-0"
            >
              {activity.icon}
            </motion.div>
            <div className="flex-1 min-w-0">
              <p className="text-gray-800 font-medium text-sm group-hover:text-blue-600 transition-colors">
                {activity.message}
              </p>
              <p className="text-gray-500 text-xs mt-1">{activity.time}</p>
            </div>
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.3, delay: index * 0.1 + 0.2 }}
              className="w-2 h-2 rounded-full bg-blue-500 flex-shrink-0 mt-2"
            />
          </motion.div>
        ))}
      </div>

      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="w-full mt-6 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold shadow-lg hover:shadow-xl transition-shadow"
      >
        Voir tout l'historique
      </motion.button>
    </motion.div>
  );
};

export default ActivityFeed;
