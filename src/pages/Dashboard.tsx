import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Header from '../components/Header';
import Footer from '../components/Footer';
import StatCard from '../components/StatCard';
import ChartCard from '../components/ChartCard';
import ActivityFeed from '../components/ActivityFeed';

const Dashboard: React.FC = () => {
  const [stats, setStats] = useState<Array<{
    id: number;
    title: string;
    value: string;
    change: string;
    trend: 'up' | 'down';
    icon: string;
  }>>([
    { id: 1, title: 'Leads générés', value: '1,247', change: '+12.5%', trend: 'up' as const, icon: '📈' },
    { id: 2, title: 'Taux de conversion', value: '23.8%', change: '+4.2%', trend: 'up' as const, icon: '🎯' },
    { id: 3, title: 'Conversations actives', value: '342', change: '+18.3%', trend: 'up' as const, icon: '💬' },
    { id: 4, title: 'ROI moyen', value: '287%', change: '+15.7%', trend: 'up' as const, icon: '💰' },
  ]);

  const [chartData] = useState({
    leads: [120, 190, 300, 250, 280, 320, 380],
    conversions: [45, 52, 68, 75, 82, 88, 95],
    months: ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Jun', 'Jul'],
  });

  const [sectorDemos] = useState([
    { id: 1, name: 'E-commerce', usage: 342, color: '#E60023' },
    { id: 2, name: 'Santé', usage: 289, color: '#98FF98' },
    { id: 3, name: 'Finance', usage: 256, color: '#002D62' },
    { id: 4, name: 'Éducation', usage: 198, color: '#87CEFA' },
    { id: 5, name: 'Technologie', usage: 167, color: '#007BFF' },
  ]);

  const [recentActivities] = useState([
    { id: 1, type: 'lead', message: 'Nouveau lead généré pour E-commerce', time: 'Il y a 5 min', icon: '✨' },
    { id: 2, type: 'conversion', message: 'Conversion réussie - Client Finance', time: 'Il y a 12 min', icon: '🎉' },
    { id: 3, type: 'demo', message: 'Démo sectorielle Santé utilisée', time: 'Il y a 18 min', icon: '🚀' },
    { id: 4, type: 'roi', message: 'ROI calculé : +287% pour Q2', time: 'Il y a 1h', icon: '📊' },
  ]);

  useEffect(() => {
    const interval = setInterval(() => {
      setStats(prev => prev.map(stat => ({
        ...stat,
        value: stat.id === 3 ? `${Math.floor(Math.random() * 50 + 300)}` : stat.value,
      })));
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50">
      <Header />
      
      <main className="container mx-auto px-4 py-8 md:py-12 pt-24 md:pt-28">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-cyan-500 bg-clip-text text-transparent mb-2">
            Tableau de bord
          </h1>
          <p className="text-gray-600 text-lg">
            Suivez vos performances et optimisez vos interactions clients
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <StatCard {...stat} />
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="lg:col-span-2"
          >
            <ChartCard data={chartData} />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            <ActivityFeed activities={recentActivities} />
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="bg-white rounded-2xl shadow-xl p-6 md:p-8"
        >
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Démos sectorielles - Utilisation</h2>
          <div className="space-y-4">
            {sectorDemos.map((sector, index) => (
              <motion.div
                key={sector.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: 0.7 + index * 0.1 }}
                className="flex items-center justify-between p-4 rounded-xl bg-gradient-to-r from-gray-50 to-gray-100 hover:shadow-lg transition-shadow"
              >
                <div className="flex items-center gap-4">
                  <div
                    className="w-4 h-4 rounded-full"
                    style={{ backgroundColor: sector.color }}
                  />
                  <span className="font-semibold text-gray-700">{sector.name}</span>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-32 md:w-48 h-3 bg-gray-200 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${(sector.usage / 400) * 100}%` }}
                      transition={{ duration: 1, delay: 0.8 + index * 0.1 }}
                      className="h-full rounded-full"
                      style={{ background: `linear-gradient(90deg, ${sector.color}, ${sector.color}88)` }}
                    />
                  </div>
                  <span className="text-gray-600 font-medium w-16 text-right">{sector.usage}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </main>

      <Footer />
    </div>
  );
};

export default Dashboard;
