// import { useState } from 'react';
// import { Link, useNavigate } from 'react-router-dom';
// import { useAuth } from '../../hooks/useAuth';
// import { useTranslation } from 'react-i18next'; // Add this
// import toast from 'react-hot-toast';
// import { Sprout, Mail, Lock, Eye, EyeOff } from 'lucide-react';
// import LanguageSwitcher from '../../components/common/LanguageSwitcher'; // Add this

// const LoginPage = () => {
//   const { t } = useTranslation(); // Add this
//   const [formData, setFormData] = useState({ email: '', password: '' });
//   const [loading, setLoading] = useState(false);
//   const [showPassword, setShowPassword] = useState(false);
//   const { login } = useAuth();
//   const navigate = useNavigate();

//  const handleSubmit = async (e) => {
//   e.preventDefault();
//   setLoading(true);

//   try {
//     const result = await login(formData);
    
//     if (result.success) {
//       toast.success(t('messages.loginSuccess'));
//       const role = result.user.role;
//       navigate(`/${role}/dashboard`);
//     } else {
//       // Handle specific error messages
//       if (result.error.includes('credentials') || result.error.includes('password')) {
//         toast.error(t('messages.invalidCredentials'));
//       } else if (result.error.includes('network') || result.error.includes('Network')) {
//         toast.error(t('messages.networkError'));
//       } else {
//         toast.error(result.error);
//       }
//     }
//   } catch (error) {
//     console.error('Login error:', error);
//     toast.error(t('messages.networkError'));
//   } finally {
//     setLoading(false);
//   }
// };

//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-primary-50 flex items-center justify-center p-4">
//       <div className="max-w-md w-full">
//         {/* Language Switcher - Top Right */}
//         <div className="flex justify-end mb-4">
//           <LanguageSwitcher />
//         </div>

//         {/* Logo & Header */}
//         <div className="text-center mb-8">
//           <div className="inline-flex items-center justify-center w-20 h-20 bg-primary-600 rounded-2xl mb-4 shadow-lg">
//             <Sprout className="w-10 h-10 text-white" />
//           </div>
//           <h1 className="text-4xl font-bold text-gray-900 mb-2">{t('common.farmstock')}</h1>
//           <p className="text-gray-600">{t('auth.welcomeBack')}</p>
//         </div>

//         {/* Login Card */}
//         <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
//           <form onSubmit={handleSubmit} className="space-y-6">
//             {/* Email */}
//             <div>
//               <label className="block text-sm font-semibold text-gray-700 mb-2">
//                 {t('auth.email')}
//               </label>
//               <div className="relative">
//                 <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
//                 <input
//                   type="email"
//                   name="email"
//                   value={formData.email}
//                   onChange={handleChange}
//                   required
//                   className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition"
//                   placeholder={t('auth.placeholders.email')}
//                 />
//               </div>
//             </div>

//             {/* Password */}
//             <div>
//               <label className="block text-sm font-semibold text-gray-700 mb-2">
//                 {t('auth.password')}
//               </label>
//               <div className="relative">
//                 <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
//                 <input
//                   type={showPassword ? 'text' : 'password'}
//                   name="password"
//                   value={formData.password}
//                   onChange={handleChange}
//                   required
//                   className="w-full pl-10 pr-12 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition"
//                   placeholder={t('auth.placeholders.password')}
//                 />
//                 <button
//                   type="button"
//                   onClick={() => setShowPassword(!showPassword)}
//                   className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
//                 >
//                   {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
//                 </button>
//               </div>
//             </div>

//             {/* Remember & Forgot */}
//             <div className="flex items-center justify-between">
//               <label className="flex items-center cursor-pointer">
//                 <input 
//                   type="checkbox" 
//                   className="w-4 h-4 text-primary-600 border-gray-300 rounded focus:ring-primary-500" 
//                 />
//                 <span className="ml-2 text-sm text-gray-600">{t('auth.rememberMe')}</span>
//               </label>
//               <a href="#" className="text-sm text-primary-600 hover:text-primary-700 font-medium">
//                 {t('auth.forgotPassword')}
//               </a>
//             </div>

//             {/* Submit Button */}
//             <button
//               type="submit"
//               disabled={loading}
//               className="w-full bg-primary-600 text-white py-3 rounded-lg font-semibold hover:bg-primary-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
//             >
//               {loading ? t('auth.loggingIn') : t('auth.loginButton')}
//             </button>
//           </form>

//           {/* Register Link */}
//           <div className="mt-6 text-center">
//             <p className="text-sm text-gray-600">
//               {t('auth.dontHaveAccount')}{' '}
//               <Link to="/register" className="text-primary-600 font-semibold hover:text-primary-700">
//                 {t('auth.registerHere')}
//               </Link>
//             </p>
//           </div>
//         </div>

//         {/* Footer */}
//         <p className="text-center text-xs text-gray-500 mt-8">
//           {t('landing.copyright')}
//         </p>
//       </div>
//     </div>
//   );
// };

// export default LoginPage;


/**
 * LoginPage.jsx
 *
 * FIX (Login 401 / result.success):
 *   - login() is now called with the formData object: login(formData)
 *     which matches AuthContext's updated signature: login(credentials)
 *   - Result handling uses the { success, user, error } shape that
 *     AuthContext.login() now returns, so toast messages fire correctly.
 */

import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { useTranslation } from 'react-i18next';
import toast from 'react-hot-toast';
import { Sprout, Mail, Lock, Eye, EyeOff } from 'lucide-react';
import LanguageSwitcher from '../../components/common/LanguageSwitcher';

const LoginPage = () => {
  const { t } = useTranslation();
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Pass the whole formData object — AuthContext.login() expects { email, password }
      const result = await login(formData);

      if (result.success) {
        toast.success(t('messages.loginSuccess'));
        navigate(`/${result.user.role}/dashboard`);
      } else {
        // result.error is the detail string from FastAPI / network error
        const msg = result.error || '';
        if (msg.toLowerCase().includes('credential') || msg.toLowerCase().includes('password') || msg.toLowerCase().includes('invalid')) {
          toast.error(t('messages.invalidCredentials'));
        } else if (msg.toLowerCase().includes('network') || msg.toLowerCase().includes('connect')) {
          toast.error(t('messages.networkError'));
        } else {
          toast.error(msg || t('messages.invalidCredentials'));
        }
      }
    } catch (error) {
      // Unexpected errors (e.g. JS exceptions, not HTTP errors)
      console.error('Login error:', error);
      toast.error(t('messages.networkError'));
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-primary-50 flex items-center justify-center p-4">
      <div className="max-w-md w-full">
        {/* Language Switcher */}
        <div className="flex justify-end mb-4">
          <LanguageSwitcher />
        </div>

        {/* Logo & Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-primary-600 rounded-2xl mb-4 shadow-lg">
            <Sprout className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-2">{t('common.farmstock')}</h1>
          <p className="text-gray-600">{t('auth.welcomeBack')}</p>
        </div>

        {/* Login Card */}
        <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Email */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                {t('auth.email')}
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition"
                  placeholder={t('auth.placeholders.email')}
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                {t('auth.password')}
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                  className="w-full pl-10 pr-12 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition"
                  placeholder={t('auth.placeholders.password')}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            {/* Remember & Forgot */}
            <div className="flex items-center justify-between">
              <label className="flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  className="w-4 h-4 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
                />
                <span className="ml-2 text-sm text-gray-600">{t('auth.rememberMe')}</span>
              </label>
              <a href="#" className="text-sm text-primary-600 hover:text-primary-700 font-medium">
                {t('auth.forgotPassword')}
              </a>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-primary-600 text-white py-3 rounded-lg font-semibold hover:bg-primary-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? t('auth.loggingIn') : t('auth.loginButton')}
            </button>
          </form>

          {/* Register Link */}
          <div className="mt-6 text-center">
            <p className="text-sm text-gray-600">
              {t('auth.dontHaveAccount')}{' '}
              <Link to="/register" className="text-primary-600 font-semibold hover:text-primary-700">
                {t('auth.registerHere')}
              </Link>
            </p>
          </div>
        </div>

        {/* Footer */}
        <p className="text-center text-xs text-gray-500 mt-8">
          {t('landing.copyright')}
        </p>
      </div>
    </div>
  );
};

export default LoginPage;
