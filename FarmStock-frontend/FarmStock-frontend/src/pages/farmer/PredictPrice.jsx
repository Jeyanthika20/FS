import { useState, useEffect } from 'react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import { useNavigate, Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { TrendingUp, ArrowLeft } from 'lucide-react';
import { predictionService } from '../../services/predictionService';

const PredictPrice = () => {
  const navigate = useNavigate();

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
      .catch(() => toast.error("Failed to load dropdown data"));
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
            <select
              name="commodity"
              value={formData.commodity}
              onChange={handleChange}
              required
              className="w-full p-3 border rounded"
            >
              <option value="">Select commodity</option>
              {commodities.map(c => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>

            {/* State */}
            <select
              name="state"
              value={formData.state}
              onChange={handleChange}
              required
              className="w-full p-3 border rounded"
            >
              <option value="">Select state</option>
              {states.map(s => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>

            {/* Market (filtered by state) */}
            <select
              name="market"
              value={formData.market}
              onChange={handleChange}
              required
              disabled={!formData.state}
              className="w-full p-3 border rounded disabled:bg-gray-100"
            >
              <option value="">
                {formData.state ? 'Select market' : 'Select state first'}
              </option>
              {markets.map(m => (
                <option key={m} value={m}>{m}</option>
              ))}
            </select>

            {/* Month & Year */}
            <div className="grid grid-cols-2 gap-4">
              <select
                name="month"
                value={formData.month}
                onChange={handleChange}
                className="w-full p-3 border rounded"
              >
                {Array.from({ length: 12 }, (_, i) => i + 1).map(m => (
                  <option key={m} value={m}>
                    {new Date(2000, m - 1).toLocaleString('default', { month: 'long' })}
                  </option>
                ))}
              </select>

              <input
                type="number"
                name="year"
                min="2014"
                max="2030"
                value={formData.year}
                onChange={handleChange}
                className="w-full p-3 border rounded"
              />
            </div>

            {/* Quantity */}
            <input
              type="number"
              name="quantity"
              value={formData.quantity}
              onChange={handleChange}
              placeholder="Quantity (kg)"
              required
              className="w-full p-3 border rounded"
            />

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-primary-600 text-white py-3 rounded disabled:opacity-60"
            >
              {loading ? 'Predicting...' : 'Predict Price'}
            </button>

          </form>

          {predictedPrice && (
            <div className="mt-6 p-4 border rounded bg-green-50">
              <p className="font-semibold">Predicted Price:</p>
              <p className="text-2xl font-bold text-green-700">
                ₹{predictedPrice.predicted_price.toFixed(2)}
              </p>
              <button
                onClick={() => navigate('/farmer/products')}
                className="mt-4 w-full bg-white border border-green-600 text-green-700 py-2 rounded hover:bg-green-100"
              >
                View My Products
              </button>
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
};

export default PredictPrice;
