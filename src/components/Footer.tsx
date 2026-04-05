import React from 'react';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-gray-400 mt-12">
      <div className="container-main">
        <div className="py-8 border-b border-gray-800">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-white font-semibold mb-4">Finance Dashboard</h3>
              <p className="text-sm">Track, analyze, and understand your financial activity with an intuitive interface.</p>
            </div>
            
            <div>
              <h4 className="text-white font-semibold mb-4">Features</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white transition">Dashboard Overview</a></li>
                <li><a href="#" className="hover:text-white transition">Transaction Management</a></li>
                <li><a href="#" className="hover:text-white transition">Financial Insights</a></li>
                <li><a href="#" className="hover:text-white transition">Role-Based Access</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-semibold mb-4">About</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white transition">Documentation</a></li>
                <li><a href="#" className="hover:text-white transition">Support</a></li>
                <li><a href="#" className="hover:text-white transition">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-white transition">Terms of Service</a></li>
              </ul>
            </div>
          </div>
        </div>

        <div className="py-6 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm">&copy; {currentYear} Finance Dashboard. All rights reserved.</p>
          <p className="text-sm">Built with React, TypeScript, and Tailwind CSS</p>
        </div>
      </div>
    </footer>
  );
};
