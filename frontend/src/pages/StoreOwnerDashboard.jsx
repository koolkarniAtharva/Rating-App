import { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import { ratingAPI } from '../utils/api';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';

export default function StoreOwnerDashboard() {
  const [storeData, setStoreData] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadStoreData();
  }, []);

  const loadStoreData = async () => {
    setLoading(true);
    try {
      const { data } = await ratingAPI.getMyStoreRatings();
      setStoreData(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Store Dashboard</h1>
          <p className="text-gray-500 mt-1">Monitor your store performance and customer feedback</p>
        </div>

        {storeData ? (
          <div className="space-y-8">
            {/* Stats Overview */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="relative overflow-hidden bg-gradient-to-br from-primary-600 to-primary-800 text-white border-none">
                <div className="relative z-10">
                  <p className="text-primary-100 font-medium mb-1">Average Rating</p>
                  <div className="flex items-baseline gap-3">
                    <h2 className="text-5xl font-bold">{storeData.average}</h2>
                    <div className="flex text-yellow-400 text-2xl">
                      {'★'.repeat(Math.round(storeData.average))}
                      <span className="text-white/30">{'★'.repeat(5 - Math.round(storeData.average))}</span>
                    </div>
                  </div>
                  <p className="mt-4 text-sm text-primary-100">Based on all customer reviews</p>
                </div>
                <div className="absolute right-0 bottom-0 opacity-10 transform translate-x-1/4 translate-y-1/4">
                  <svg className="w-48 h-48" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                </div>
              </Card>

              <Card className="flex flex-col justify-center">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-gray-500 font-medium">Total Reviews</p>
                  <span className="text-3xl">📝</span>
                </div>
                <h2 className="text-4xl font-bold text-gray-900">{storeData.ratings.length}</h2>
                <p className="text-sm text-gray-500 mt-2">Customer feedback received</p>
              </Card>
            </div>

            {/* Recent Reviews */}
            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Recent Reviews</h3>
              <div className="grid grid-cols-1 gap-4">
                {storeData.ratings.length > 0 ? (
                  storeData.ratings.map((rating) => (
                    <Card key={rating.id} className="hover:shadow-md transition-shadow">
                      <div className="flex items-start justify-between">
                        <div className="flex items-start gap-4">
                          <div className="h-10 w-10 rounded-full bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center text-gray-600 font-bold">
                            {rating.userName.charAt(0)}
                          </div>
                          <div>
                            <h4 className="font-bold text-gray-900">{rating.userName}</h4>
                            <p className="text-sm text-gray-500">{rating.userEmail}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="flex text-yellow-400 mb-1 justify-end">
                            {'★'.repeat(rating.value)}
                            <span className="text-gray-200">{'★'.repeat(5 - rating.value)}</span>
                          </div>
                          <p className="text-xs text-gray-400">
                            {new Date(rating.createdAt).toLocaleDateString(undefined, { 
                              year: 'numeric', 
                              month: 'long', 
                              day: 'numeric' 
                            })}
                          </p>
                        </div>
                      </div>
                    </Card>
                  ))
                ) : (
                  <Card className="text-center py-12">
                    <div className="text-4xl mb-3">📭</div>
                    <p className="text-gray-500 font-medium">No reviews yet</p>
                    <p className="text-sm text-gray-400">Share your store link to get more reviews!</p>
                  </Card>
                )}
              </div>
            </div>
          </div>
        ) : (
          !loading && (
            <Card className="text-center py-16">
              <div className="text-6xl mb-4">🏪</div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Store not found</h3>
              <p className="text-gray-500">Please contact support to link your store.</p>
            </Card>
          )
        )}
      </div>
    </div>
  );
}
