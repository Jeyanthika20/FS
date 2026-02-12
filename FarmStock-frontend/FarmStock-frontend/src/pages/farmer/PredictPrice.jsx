import { useState, useEffect } from 'react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { TrendingUp, ArrowLeft } from 'lucide-react';
import { predictionService } from '../../services/predictionService';

const PredictPrice = () => {
  const [formData, setFormData] = useState({
    commodity: '',
    state: '',
    market: '',
    month: new Date().getMonth() + 1,
    year: new Date().getFullYear(),
    quantity: '',
  });

  const [states, setStates] = useState([]);
  const [marketsByState, setMarketsByState] = useState({});
  const [markets, setMarkets] = useState([]);
  const [commodities, setCommodities] = useState([]);

  const [loading, setLoading] = useState(false);
  const [predictedPrice, setPredictedPrice] = useState(null);

  // Load metadata from backend
  useEffect(() => {
    Promise.all([
      fetch('http://localhost:8000/meta/states').then(res => res.json()),
      fetch('http://localhost:8000/meta/markets-by-state').then(res => res.json()),
      fetch('http://localhost:8000/meta/commodities').then(res => res.json()),
    ])
      .then(([statesData, marketsStateData, commoditiesData]) => {
        setStates(statesData);
        setMarketsByState(marketsStateData);
        setCommodities(commoditiesData);
      })
      .catch(() => toast.error('Failed to load dropdown data'));
  }, []);

  // Filter markets when state changes
  useEffect(() => {
    if (formData.state && marketsByState[formData.state]) {
      setMarkets(marketsByState[formData.state]);
      setFormData(prev => ({ ...prev, market: '' }));
    } else {
      setMarkets([]);
    }
  }, [formData.state, marketsByState]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setPredictedPrice(null);

    try {
      const result = await predictionService.predictPrice({
        commodity: formData.commodity,
        state: formData.state,
        market: formData.market,
        month: parseInt(formData.month),
        year: parseInt(formData.year),
        quantity: parseFloat(formData.quantity),
      });

      if (result.success) {
        setPredictedPrice(result.data);
        toast.success('Price predicted successfully!');
      } else {
        toast.error(result.error || 'Prediction failed');
      }
    } catch (err) {
      toast.error('Failed to predict price');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <DashboardLayout>
      <div className="max-w-3xl">

        <Link to="/farmer/dashboard" className="inline-flex items-center space-x-2 text-gray-600 hover:text-gray-900 mb-6">
          <ArrowLeft className="w-5 h-5" />
          <span>Back to Dashboard</span>
        </Link>

        <div className="mb-6 flex items-center space-x-3">
          <div className="bg-primary-100 p-3 rounded-lg">
            <TrendingUp className="w-6 h-6 text-primary-600" />
          </div>
          <div>
            <h1 className="text-2xl font-bold">Predict Crop Price</h1>
            <p className="text-gray-600">AI-powered price prediction</p>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border p-6">
          <form onSubmit={handleSubmit} className="space-y-6">

            {/* Commodity */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Commodity</label>
              <select
                name="commodity"
                value={formData.commodity}
                onChange={handleChange}
                required
                className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
              >
                <option value="">Select commodity</option>
                {commodities.map(c => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>

            {/* State */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">State</label>
              <select
                name="state"
                value={formData.state}
                onChange={handleChange}
                required
                className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
              >
                <option value="">Select state</option>
                {states.map(s => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>

            {/* Market (filtered by state) */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Market</label>
              <select
                name="market"
                value={formData.market}
                onChange={handleChange}
                required
                disabled={!formData.state}
                className="w-full p-3 border rounded-lg disabled:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-primary-500"
              >
                <option value="">
                  {formData.state ? 'Select market' : 'Select state first'}
                </option>
                {markets.map(m => (
                  <option key={m} value={m}>{m}</option>
                ))}
              </select>
            </div>

            {/* Month & Year */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Month</label>
                <select
                  name="month"
                  value={formData.month}
                  onChange={handleChange}
                  className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                >
                  {Array.from({ length: 12 }, (_, i) => i + 1).map(m => (
                    <option key={m} value={m}>
                      {new Date(2000, m - 1).toLocaleString('default', { month: 'long' })}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Year</label>
                <input
                  type="number"
                  name="year"
                  min="2014"
                  max="2030"
                  value={formData.year}
                  onChange={handleChange}
                  className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                />
              </div>
            </div>

            {/* Quantity */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Quantity (kg)</label>
              <input
                type="number"
                name="quantity"
                value={formData.quantity}
                onChange={handleChange}
                placeholder="Enter quantity in kg"
                required
                min="0.1"
                step="0.1"
                className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-primary-600 text-white py-3 rounded-lg disabled:opacity-60 hover:bg-primary-700 transition font-semibold"
            >
              {loading ? 'Predicting...' : 'Predict Price'}
            </button>

          </form>

          {/* Prediction Result - Only shows price, does NOT save to database */}
          {predictedPrice && (
            <div className="mt-6 p-6 border rounded-lg bg-green-50">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Prediction Result</h3>
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div>
                  <p className="text-sm text-gray-600">Commodity</p>
                  <p className="font-semibold">{predictedPrice.commodity}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">State</p>
                  <p className="font-semibold">{predictedPrice.state}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Market</p>
                  <p className="font-semibold">{predictedPrice.market}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Quantity</p>
                  <p className="font-semibold">{predictedPrice.quantity} kg</p>
                </div>
              </div>
              <div className="bg-white p-4 rounded-lg border-2 border-green-500">
                <p className="text-sm text-gray-600 mb-1">Predicted Price per kg</p>
                <p className="text-3xl font-bold text-green-700">
                  ₹{predictedPrice.predicted_price.toFixed(2)}
                </p>
                <p className="text-sm text-gray-600 mt-2">
                  Total Value: ₹{(predictedPrice.predicted_price * predictedPrice.quantity).toFixed(2)}
                </p>
              </div>
              <p className="text-xs text-gray-500 mt-3">
                * This is a price prediction only. Use this to guide your pricing when adding products.
              </p>
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
};

export default PredictPrice;
