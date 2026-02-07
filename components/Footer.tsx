import React from 'react';

export default function Footer() {
    return (
        <footer className="bg-gray-900 text-white py-16 px-6 z-10 relative">
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
                <div className="space-y-4">
                    <h3 className="text-2xl font-bold bg-clip-text text-transparent bg-linear-to-r from-orange-500 to-pink-500">Nano Banana</h3>
                    <p className="text-gray-400 text-sm leading-relaxed">
                        The future of speed. We use innovation to unlock human potential&apos;delivering the most responsive ride possible.</p>
                </div>
                <div>
                    <h4 className="font-bold mb-6 text-orange-500">Shop</h4>
                    <ul className="space-y-3 text-gray-400 text-sm">
                        <li><a href="#" className="hover:text-white transition-colors">Nike</a></li>
                        <li><a href="#" className="hover:text-white transition-colors">Jordan Brand</a></li>
                        <li><a href="#" className="hover:text-white transition-colors">Converse</a></li>
                    </ul>
                </div>
                <div>
                    <h4 className="font-bold mb-6 text-orange-500">Support</h4>
                    <ul className="space-y-3 text-gray-400 text-sm">
                        <li><a href="#" className="hover:text-white transition-colors">FAQ & Returns</a></li>
                        <li><a href="#" className="hover:text-white transition-colors">Shipping Info</a></li>
                        <li><a href="#" className="hover:text-white transition-colors">Contact Us</a></li>
                    </ul>
                </div>
                <div>
                    <h4 className="font-bold mb-6 text-orange-500">Stay Fresh</h4>
                    <p className="text-gray-500 text-xs mb-4">Join our newsletter for exclusive drops.</p>
                    <div className="flex gap-2">
                        <input
                            type="email"
                            placeholder="Email address"
                            className="bg-gray-800/50 border border-gray-700 rounded-lg px-4 py-2 w-full text-sm focus:outline-none focus:border-orange-500 transition-colors"
                        />
                        <button className="bg-linear-to-r from-orange-500 to-pink-500 px-4 py-2 rounded-lg text-white font-medium hover:opacity-90 transition-opacity">
                            Go
                        </button>
                    </div>
                </div>
            </div>
            <div className="mt-16 pt-8 border-t border-gray-800 text-center text-gray-600 text-xs">
                &copy; {new Date().getFullYear()} Nano Banana Inc. All rights reserved.
            </div>
        </footer>
    );
}
