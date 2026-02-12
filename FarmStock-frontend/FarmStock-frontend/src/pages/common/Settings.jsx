// import { useState } from 'react';
// import DashboardLayout from '../../components/layout/DashboardLayout';
// import { useAuth } from '../../hooks/useAuth';
// import { Lock, Bell, Globe, Shield, HelpCircle } from 'lucide-react';
// import toast from 'react-hot-toast';

// const Settings = () => {
//   const { user } = useAuth();
//   const [notifications, setNotifications] = useState({
//     orderUpdates: true,
//     productAlerts: true,
//     promotions: false,
//     newsletter: true,
//   });

//   const handleNotificationChange = (key) => {
//     setNotifications(prev => ({
//       ...prev,
//       [key]: !prev[key]
//     }));
//     toast.success('Notification preference updated');
//   };

//   return (
//     <DashboardLayout>
//       <div className="max-w-4xl mx-auto">
//         <div className="mb-6">
//           <h1 className="text-2xl font-bold text-gray-900">Settings</h1>
//           <p className="text-gray-600 mt-1">Manage your account preferences and settings</p>
//         </div>

//         <div className="space-y-6">
//           {/* Account Security */}
//           <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
//             <div className="flex items-center space-x-3 mb-6">
//               <div className="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center">
//                 <Lock className="w-5 h-5 text-primary-600" />
//               </div>
//               <div>
//                 <h2 className="text-lg font-semibold text-gray-900">Account Security</h2>
//                 <p className="text-sm text-gray-500">Manage your password and security settings</p>
//               </div>
//             </div>

//             <div className="space-y-4">
//               <div className="flex items-center justify-between py-3 border-b border-gray-100">
//                 <div>
//                   <p className="font-medium text-gray-900">Password</p>
//                   <p className="text-sm text-gray-500">Last changed 30 days ago</p>
//                 </div>
//                 <button className="text-primary-600 hover:text-primary-700 font-medium text-sm">
//                   Change Password
//                 </button>
//               </div>

//               <div className="flex items-center justify-between py-3 border-b border-gray-100">
//                 <div>
//                   <p className="font-medium text-gray-900">Two-Factor Authentication</p>
//                   <p className="text-sm text-gray-500">Add an extra layer of security</p>
//                 </div>
//                 <button className="text-primary-600 hover:text-primary-700 font-medium text-sm">
//                   Enable
//                 </button>
//               </div>

//               <div className="flex items-center justify-between py-3">
//                 <div>
//                   <p className="font-medium text-gray-900">Active Sessions</p>
//                   <p className="text-sm text-gray-500">Manage devices logged into your account</p>
//                 </div>
//                 <button className="text-primary-600 hover:text-primary-700 font-medium text-sm">
//                   View All
//                 </button>
//               </div>
//             </div>
//           </div>

//           {/* Notification Preferences */}
//           <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
//             <div className="flex items-center space-x-3 mb-6">
//               <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
//                 <Bell className="w-5 h-5 text-blue-600" />
//               </div>
//               <div>
//                 <h2 className="text-lg font-semibold text-gray-900">Notifications</h2>
//                 <p className="text-sm text-gray-500">Choose what you want to be notified about</p>
//               </div>
//             </div>

//             <div className="space-y-4">
//               <div className="flex items-center justify-between py-3 border-b border-gray-100">
//                 <div>
//                   <p className="font-medium text-gray-900">Order Updates</p>
//                   <p className="text-sm text-gray-500">Get notified about order status changes</p>
//                 </div>
//                 <button
//                   onClick={() => handleNotificationChange('orderUpdates')}
//                   className={`relative inline-flex h-6 w-11 items-center rounded-full transition ${
//                     notifications.orderUpdates ? 'bg-primary-600' : 'bg-gray-300'
//                   }`}
//                 >
//                   <span
//                     className={`inline-block h-4 w-4 transform rounded-full bg-white transition ${
//                       notifications.orderUpdates ? 'translate-x-6' : 'translate-x-1'
//                     }`}
//                   />
//                 </button>
//               </div>

//               <div className="flex items-center justify-between py-3 border-b border-gray-100">
//                 <div>
//                   <p className="font-medium text-gray-900">Product Alerts</p>
//                   <p className="text-sm text-gray-500">Alerts about your listed products</p>
//                 </div>
//                 <button
//                   onClick={() => handleNotificationChange('productAlerts')}
//                   className={`relative inline-flex h-6 w-11 items-center rounded-full transition ${
//                     notifications.productAlerts ? 'bg-primary-600' : 'bg-gray-300'
//                   }`}
//                 >
//                   <span
//                     className={`inline-block h-4 w-4 transform rounded-full bg-white transition ${
//                       notifications.productAlerts ? 'translate-x-6' : 'translate-x-1'
//                     }`}
//                   />
//                 </button>
//               </div>

//               <div className="flex items-center justify-between py-3 border-b border-gray-100">
//                 <div>
//                   <p className="font-medium text-gray-900">Promotions</p>
//                   <p className="text-sm text-gray-500">Special offers and promotions</p>
//                 </div>
//                 <button
//                   onClick={() => handleNotificationChange('promotions')}
//                   className={`relative inline-flex h-6 w-11 items-center rounded-full transition ${
//                     notifications.promotions ? 'bg-primary-600' : 'bg-gray-300'
//                   }`}
//                 >
//                   <span
//                     className={`inline-block h-4 w-4 transform rounded-full bg-white transition ${
//                       notifications.promotions ? 'translate-x-6' : 'translate-x-1'
//                     }`}
//                   />
//                 </button>
//               </div>

//               <div className="flex items-center justify-between py-3">
//                 <div>
//                   <p className="font-medium text-gray-900">Newsletter</p>
//                   <p className="text-sm text-gray-500">Weekly newsletter with tips and updates</p>
//                 </div>
//                 <button
//                   onClick={() => handleNotificationChange('newsletter')}
//                   className={`relative inline-flex h-6 w-11 items-center rounded-full transition ${
//                     notifications.newsletter ? 'bg-primary-600' : 'bg-gray-300'
//                   }`}
//                 >
//                   <span
//                     className={`inline-block h-4 w-4 transform rounded-full bg-white transition ${
//                       notifications.newsletter ? 'translate-x-6' : 'translate-x-1'
//                     }`}
//                   />
//                 </button>
//               </div>
//             </div>
//           </div>

//           {/* Language & Region */}
//           <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
//             <div className="flex items-center space-x-3 mb-6">
//               <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
//                 <Globe className="w-5 h-5 text-green-600" />
//               </div>
//               <div>
//                 <h2 className="text-lg font-semibold text-gray-900">Language & Region</h2>
//                 <p className="text-sm text-gray-500">Set your preferred language and region</p>
//               </div>
//             </div>

//             <div className="space-y-4">
//               <div className="flex items-center justify-between py-3 border-b border-gray-100">
//                 <div>
//                   <p className="font-medium text-gray-900">Language</p>
//                   <p className="text-sm text-gray-500">English (US)</p>
//                 </div>
//                 <button className="text-primary-600 hover:text-primary-700 font-medium text-sm">
//                   Change
//                 </button>
//               </div>

//               <div className="flex items-center justify-between py-3">
//                 <div>
//                   <p className="font-medium text-gray-900">Time Zone</p>
//                   <p className="text-sm text-gray-500">GMT+5:30 (India Standard Time)</p>
//                 </div>
//                 <button className="text-primary-600 hover:text-primary-700 font-medium text-sm">
//                   Change
//                 </button>
//               </div>
//             </div>
//           </div>

//           {/* Privacy */}
//           <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
//             <div className="flex items-center space-x-3 mb-6">
//               <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
//                 <Shield className="w-5 h-5 text-purple-600" />
//               </div>
//               <div>
//                 <h2 className="text-lg font-semibold text-gray-900">Privacy</h2>
//                 <p className="text-sm text-gray-500">Control your privacy settings</p>
//               </div>
//             </div>

//             <div className="space-y-4">
//               <div className="flex items-center justify-between py-3 border-b border-gray-100">
//                 <div>
//                   <p className="font-medium text-gray-900">Profile Visibility</p>
//                   <p className="text-sm text-gray-500">Who can see your profile</p>
//                 </div>
//                 <button className="text-primary-600 hover:text-primary-700 font-medium text-sm">
//                   Everyone
//                 </button>
//               </div>

//               <div className="flex items-center justify-between py-3 border-b border-gray-100">
//                 <div>
//                   <p className="font-medium text-gray-900">Data Sharing</p>
//                   <p className="text-sm text-gray-500">Manage data sharing preferences</p>
//                 </div>
//                 <button className="text-primary-600 hover:text-primary-700 font-medium text-sm">
//                   Manage
//                 </button>
//               </div>

//               <div className="flex items-center justify-between py-3">
//                 <div>
//                   <p className="font-medium text-gray-900">Download Your Data</p>
//                   <p className="text-sm text-gray-500">Get a copy of your data</p>
//                 </div>
//                 <button className="text-primary-600 hover:text-primary-700 font-medium text-sm">
//                   Request
//                 </button>
//               </div>
//             </div>
//           </div>

//           {/* Help & Support */}
//           <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
//             <div className="flex items-center space-x-3 mb-6">
//               <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
//                 <HelpCircle className="w-5 h-5 text-orange-600" />
//               </div>
//               <div>
//                 <h2 className="text-lg font-semibold text-gray-900">Help & Support</h2>
//                 <p className="text-sm text-gray-500">Get help or provide feedback</p>
//               </div>
//             </div>

//             <div className="space-y-4">
//               <div className="flex items-center justify-between py-3 border-b border-gray-100">
//                 <div>
//                   <p className="font-medium text-gray-900">Help Center</p>
//                   <p className="text-sm text-gray-500">Browse FAQs and guides</p>
//                 </div>
//                 <button className="text-primary-600 hover:text-primary-700 font-medium text-sm">
//                   Visit
//                 </button>
//               </div>

//               <div className="flex items-center justify-between py-3 border-b border-gray-100">
//                 <div>
//                   <p className="font-medium text-gray-900">Contact Support</p>
//                   <p className="text-sm text-gray-500">Get in touch with our team</p>
//                 </div>
//                 <button className="text-primary-600 hover:text-primary-700 font-medium text-sm">
//                   Contact
//                 </button>
//               </div>

//               <div className="flex items-center justify-between py-3">
//                 <div>
//                   <p className="font-medium text-gray-900">Send Feedback</p>
//                   <p className="text-sm text-gray-500">Help us improve FarmStock</p>
//                 </div>
//                 <button className="text-primary-600 hover:text-primary-700 font-medium text-sm">
//                   Send
//                 </button>
//               </div>
//             </div>
//           </div>

//           {/* Danger Zone */}
//           <div className="bg-red-50 rounded-xl border border-red-200 p-6">
//             <h2 className="text-lg font-semibold text-red-900 mb-4">Danger Zone</h2>
//             <div className="space-y-3">
//               <div className="flex items-center justify-between py-3 border-b border-red-200">
//                 <div>
//                   <p className="font-medium text-red-900">Deactivate Account</p>
//                   <p className="text-sm text-red-700">Temporarily disable your account</p>
//                 </div>
//                 <button className="text-red-600 hover:text-red-700 font-medium text-sm">
//                   Deactivate
//                 </button>
//               </div>
//               <div className="flex items-center justify-between py-3">
//                 <div>
//                   <p className="font-medium text-red-900">Delete Account</p>
//                   <p className="text-sm text-red-700">Permanently delete your account and data</p>
//                 </div>
//                 <button className="text-red-600 hover:text-red-700 font-medium text-sm">
//                   Delete
//                 </button>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </DashboardLayout>
//   );
// };

// export default Settings;


/**
 * Settings.jsx
 *
 * FIX: Removed `const { user } = useAuth();` — user was destructured but
 *      never referenced anywhere in this component, causing the
 *      "declared but value never read" lint warning.
 */

import { useState } from 'react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import { Lock, Bell, Globe, Shield, HelpCircle } from 'lucide-react';
import toast from 'react-hot-toast';

const Settings = () => {
  const [notifications, setNotifications] = useState({
    orderUpdates: true,
    productAlerts: true,
    promotions: false,
    newsletter: true,
  });

  const handleNotificationChange = (key) => {
    setNotifications(prev => ({ ...prev, [key]: !prev[key] }));
    toast.success('Notification preference updated');
  };

  return (
    <DashboardLayout>
      <div className="max-w-4xl mx-auto">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900">Settings</h1>
          <p className="text-gray-600 mt-1">Manage your account preferences and settings</p>
        </div>

        <div className="space-y-6">
          {/* Account Security */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center">
                <Lock className="w-5 h-5 text-primary-600" />
              </div>
              <div>
                <h2 className="text-lg font-semibold text-gray-900">Account Security</h2>
                <p className="text-sm text-gray-500">Manage your password and security settings</p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between py-3 border-b border-gray-100">
                <div>
                  <p className="font-medium text-gray-900">Password</p>
                  <p className="text-sm text-gray-500">Last changed 30 days ago</p>
                </div>
                <button className="text-primary-600 hover:text-primary-700 font-medium text-sm">
                  Change Password
                </button>
              </div>

              <div className="flex items-center justify-between py-3 border-b border-gray-100">
                <div>
                  <p className="font-medium text-gray-900">Two-Factor Authentication</p>
                  <p className="text-sm text-gray-500">Add an extra layer of security</p>
                </div>
                <button className="text-primary-600 hover:text-primary-700 font-medium text-sm">
                  Enable
                </button>
              </div>

              <div className="flex items-center justify-between py-3">
                <div>
                  <p className="font-medium text-gray-900">Active Sessions</p>
                  <p className="text-sm text-gray-500">Manage devices logged into your account</p>
                </div>
                <button className="text-primary-600 hover:text-primary-700 font-medium text-sm">
                  View All
                </button>
              </div>
            </div>
          </div>

          {/* Notification Preferences */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                <Bell className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <h2 className="text-lg font-semibold text-gray-900">Notifications</h2>
                <p className="text-sm text-gray-500">Choose what you want to be notified about</p>
              </div>
            </div>

            <div className="space-y-4">
              {[
                { key: 'orderUpdates',  label: 'Order Updates',  desc: 'Get notified about order status changes' },
                { key: 'productAlerts', label: 'Product Alerts', desc: 'Alerts about your listed products' },
                { key: 'promotions',    label: 'Promotions',     desc: 'Special offers and promotions' },
                { key: 'newsletter',    label: 'Newsletter',     desc: 'Weekly newsletter with tips and updates' },
              ].map(({ key, label, desc }, idx, arr) => (
                <div
                  key={key}
                  className={`flex items-center justify-between py-3 ${idx < arr.length - 1 ? 'border-b border-gray-100' : ''}`}
                >
                  <div>
                    <p className="font-medium text-gray-900">{label}</p>
                    <p className="text-sm text-gray-500">{desc}</p>
                  </div>
                  <button
                    onClick={() => handleNotificationChange(key)}
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition ${
                      notifications[key] ? 'bg-primary-600' : 'bg-gray-300'
                    }`}
                  >
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-white transition ${
                        notifications[key] ? 'translate-x-6' : 'translate-x-1'
                      }`}
                    />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Language & Region */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                <Globe className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <h2 className="text-lg font-semibold text-gray-900">Language & Region</h2>
                <p className="text-sm text-gray-500">Set your preferred language and region</p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between py-3 border-b border-gray-100">
                <div>
                  <p className="font-medium text-gray-900">Language</p>
                  <p className="text-sm text-gray-500">English (US)</p>
                </div>
                <button className="text-primary-600 hover:text-primary-700 font-medium text-sm">Change</button>
              </div>
              <div className="flex items-center justify-between py-3">
                <div>
                  <p className="font-medium text-gray-900">Time Zone</p>
                  <p className="text-sm text-gray-500">GMT+5:30 (India Standard Time)</p>
                </div>
                <button className="text-primary-600 hover:text-primary-700 font-medium text-sm">Change</button>
              </div>
            </div>
          </div>

          {/* Privacy */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                <Shield className="w-5 h-5 text-purple-600" />
              </div>
              <div>
                <h2 className="text-lg font-semibold text-gray-900">Privacy</h2>
                <p className="text-sm text-gray-500">Control your privacy settings</p>
              </div>
            </div>

            <div className="space-y-4">
              {[
                ['Profile Visibility', 'Who can see your profile', 'Everyone'],
                ['Data Sharing', 'Manage data sharing preferences', 'Manage'],
                ['Download Your Data', 'Get a copy of your data', 'Request'],
              ].map(([label, desc, action], idx, arr) => (
                <div key={label} className={`flex items-center justify-between py-3 ${idx < arr.length - 1 ? 'border-b border-gray-100' : ''}`}>
                  <div>
                    <p className="font-medium text-gray-900">{label}</p>
                    <p className="text-sm text-gray-500">{desc}</p>
                  </div>
                  <button className="text-primary-600 hover:text-primary-700 font-medium text-sm">{action}</button>
                </div>
              ))}
            </div>
          </div>

          {/* Help & Support */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                <HelpCircle className="w-5 h-5 text-orange-600" />
              </div>
              <div>
                <h2 className="text-lg font-semibold text-gray-900">Help & Support</h2>
                <p className="text-sm text-gray-500">Get help or provide feedback</p>
              </div>
            </div>

            <div className="space-y-4">
              {[
                ['Help Center',     'Browse FAQs and guides',           'Visit'],
                ['Contact Support', 'Get in touch with our team',       'Contact'],
                ['Send Feedback',   'Help us improve FarmStock',        'Send'],
              ].map(([label, desc, action], idx, arr) => (
                <div key={label} className={`flex items-center justify-between py-3 ${idx < arr.length - 1 ? 'border-b border-gray-100' : ''}`}>
                  <div>
                    <p className="font-medium text-gray-900">{label}</p>
                    <p className="text-sm text-gray-500">{desc}</p>
                  </div>
                  <button className="text-primary-600 hover:text-primary-700 font-medium text-sm">{action}</button>
                </div>
              ))}
            </div>
          </div>

          {/* Danger Zone */}
          <div className="bg-red-50 rounded-xl border border-red-200 p-6">
            <h2 className="text-lg font-semibold text-red-900 mb-4">Danger Zone</h2>
            <div className="space-y-3">
              <div className="flex items-center justify-between py-3 border-b border-red-200">
                <div>
                  <p className="font-medium text-red-900">Deactivate Account</p>
                  <p className="text-sm text-red-700">Temporarily disable your account</p>
                </div>
                <button className="text-red-600 hover:text-red-700 font-medium text-sm">Deactivate</button>
              </div>
              <div className="flex items-center justify-between py-3">
                <div>
                  <p className="font-medium text-red-900">Delete Account</p>
                  <p className="text-sm text-red-700">Permanently delete your account and data</p>
                </div>
                <button className="text-red-600 hover:text-red-700 font-medium text-sm">Delete</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Settings;
