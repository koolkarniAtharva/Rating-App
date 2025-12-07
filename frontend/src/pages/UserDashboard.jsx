import { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import { storeAPI, ratingAPI } from '../utils/api';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import Badge from '../components/ui/Badge';

export default function UserDashboard() {
  const [stores, setStores] = useState([]);
  const [search, setSearch] = useState({ name: '', address: '' });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadStores();
  }, []);

  const loadStores = async () => {
    setLoading(true);
    try {
      const { data } = await storeAPI.getAll(search);
      setStores(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleRating = async (storeId, value, isUpdate = false) => {
    try {
      if (isUpdate) {
        await ratingAPI.update(storeId, { value });
      } else {
        await ratingAPI.submit(storeId, { value });
      }
      loadStores(); // Refresh to show updated rating
    } catch (err) {
      alert(err.response?.data?.error || 'Failed to submit rating');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Discover Amazing Stores</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Find and rate the best stores in your area. Your feedback helps others make better choices.
          </p>
        </div>

        {/* Search Section */}
        <Card className="mb-12 !p-8 bg-gradient-to-r from-primary-500/5 to-blue-500/5 border-primary-100">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
            <Input
              label="Search by Name"
              placeholder="e.g. Best Electronics"
              value={search.name}
              onChange={(e) => setSearch({ ...search, name: e.target.value })}
              className="bg-white"
            />
            <Input
              label="Search by Location"
              placeholder="e.g. Downtown"
              value={search.address}
              onChange={(e) => setSearch({ ...search, address: e.target.value })}
              className="bg-white"
            />
            <Button 
              onClick={loadStores} 
              className="h-[42px] mb-[1px]"
              isLoading={loading}
            >
              Search Stores
            </Button>
          </div>
        </Card>

        {/* Stores Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {stores.map((store) => (
            <StoreCard key={store.id} store={store} onRate={handleRating} />
          ))}
        </div>

        {stores.length === 0 && !loading && (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">No stores found</h3>
            <p className="text-gray-500">Try adjusting your search criteria</p>
          </div>
        )}
      </div>
    </div>
  );
}

function StoreCard({ store, onRate }) {
  const [showRating, setShowRating] = useState(false);
  const [selectedRating, setSelectedRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);

  const handleSubmit = () => {
    if (selectedRating > 0) {
      const isUpdate = store.userRating !== null;
      onRate(store.id, selectedRating, isUpdate);
      setShowRating(false);
    }
  };

  return (
    <Card className="flex flex-col h-full hover:shadow-xl transition-all duration-300 group border-t-4 border-t-primary-500">
      <div className="flex-1">
        <div className="flex justify-between items-start mb-4">
          <h3 className="text-xl font-bold text-gray-900 line-clamp-1 group-hover:text-primary-600 transition-colors">
            {store.name}
          </h3>
          {store.userRating && (
            <Badge variant="success" className="whitespace-nowrap">
              You Rated: {store.userRating} ★
            </Badge>
          )}
        </div>
        
        <div className="space-y-2 mb-6">
          <div className="flex items-start gap-2 text-sm text-gray-600">
            <span className="mt-0.5">📍</span>
            <p className="line-clamp-2">{store.address}</p>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <span>📧</span>
            <p className="truncate">{store.email}</p>
          </div>
        </div>
      </div>

      <div className="pt-4 border-t border-gray-100 mt-auto">
        <div className="flex items-center justify-between mb-4">
          <div className="flex flex-col">
            <span className="text-xs text-gray-500 uppercase font-semibold tracking-wider">Average Rating</span>
            <div className="flex items-center gap-2">
              <span className="text-2xl font-bold text-gray-900">{store.rating}</span>
              <div className="flex text-yellow-400 text-sm">
                {'★'.repeat(Math.round(store.rating))}
                <span className="text-gray-200">{'★'.repeat(5 - Math.round(store.rating))}</span>
              </div>
            </div>
          </div>
          <div className="text-right">
            <span className="text-xs text-gray-500 uppercase font-semibold tracking-wider">Reviews</span>
            <p className="text-sm font-medium text-gray-900">{store.totalRatings} total</p>
          </div>
        </div>

        {!showRating ? (
          <Button 
            onClick={() => setShowRating(true)}
            variant={store.userRating ? "secondary" : "primary"}
            className="w-full"
          >
            {store.userRating ? 'Update Your Rating' : 'Rate This Store'}
          </Button>
        ) : (
          <div className="animate-fade-in bg-gray-50 p-4 rounded-lg">
            <p className="text-sm font-medium text-center text-gray-700 mb-3">Select your rating</p>
            <div className="flex justify-center gap-2 mb-4">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  onClick={() => setSelectedRating(star)}
                  onMouseEnter={() => setHoverRating(star)}
                  onMouseLeave={() => setHoverRating(0)}
                  className={`text-2xl transition-transform hover:scale-110 focus:outline-none ${
                    star <= (hoverRating || selectedRating) ? 'text-yellow-400' : 'text-gray-300'
                  }`}
                >
                  ★
                </button>
              ))}
            </div>
            <div className="flex gap-2">
              <Button 
                variant="secondary" 
                onClick={() => setShowRating(false)}
                className="flex-1 text-xs"
              >
                Cancel
              </Button>
              <Button
                onClick={handleSubmit}
                disabled={selectedRating === 0}
                className="flex-1 text-xs"
              >
                Submit
              </Button>
            </div>
          </div>
        )}
      </div>
    </Card>
  );
}
