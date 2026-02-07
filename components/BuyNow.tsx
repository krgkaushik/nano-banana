"use client";
import React from 'react';
import { motion } from 'framer-motion';
import { Product } from '@/data/products';
import { Truck, RotateCcw, Check } from 'lucide-react';

export default function BuyNow({ product }: { product: Product }) {
    return (
        <section className="py-24 px-6 max-w-6xl mx-auto min-h-[60vh] flex items-center justify-center">
            <div className="bg-white rounded-3xl p-8 md:p-12 shadow-xl border border-gray-100 w-full grid grid-cols-1 md:grid-cols-2 gap-12 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-linear-to-br from-orange-100 to-pink-100 rounded-full blur-3xl opacity-50 pointer-events-none -mr-20 -mt-20" />

                <div className="z-10">
                    <div className="inline-block px-3 py-1 rounded-full bg-black text-white text-xs font-bold mb-6 tracking-wide">
                        IN STOCK
                    </div>
                    <h2 className="text-4xl md:text-6xl font-black mb-2">{product.buyNowSection.price}</h2>
                    <p className="text-gray-500 mb-8">{product.buyNowSection.unit}</p>

                    <div className="space-y-4 mb-8">
                        {product.buyNowSection.processingParams.map((param, idx) => (
                            <div key={idx} className="flex items-center gap-3">
                                <div className="w-6 h-6 rounded-full bg-green-100 text-green-600 flex items-center justify-center">
                                    <Check size={14} strokeWidth={3} />
                                </div>
                                <span className="font-medium text-gray-700">{param}</span>
                            </div>
                        ))}
                    </div>

                    <div className="space-y-4 text-sm text-gray-500 border-t pt-6 border-gray-100">
                        <div className="flex items-start gap-3">
                            <Truck className="shrink-0 mt-0.5" size={18} />
                            <p>{product.buyNowSection.deliveryPromise}</p>
                        </div>
                        <div className="flex items-start gap-3">
                            <RotateCcw className="shrink-0 mt-0.5" size={18} />
                            <p>{product.buyNowSection.returnPolicy}</p>
                        </div>
                    </div>
                </div>

                <div className="flex flex-col justify-center gap-6 z-10">
                    <div className="p-6 bg-gray-50 rounded-2xl">
                        <div className="flex justify-between items-center mb-2">
                            <span className="font-bold">One-time Purchase</span>
                            <div className="w-4 h-4 rounded-full border-4 border-orange-500" />
                        </div>
                        <p className="text-sm text-gray-500">Standard delivery</p>
                    </div>

                    <div className="p-6 border border-gray-200 rounded-2xl opacity-60 hover:opacity-100 transition-opacity cursor-pointer">
                        <div className="flex justify-between items-center mb-2">
                            <span className="font-bold">Subscribe & Save 15%</span>
                            <div className="w-4 h-4 rounded-full border border-gray-300" />
                        </div>
                        <p className="text-sm text-gray-500">Get fresh juice delivered weekly.</p>
                    </div>

                    <button className="w-full py-4 rounded-xl bg-black text-white font-bold text-lg hover:bg-gray-800 transition-transform active:scale-95 shadow-xl hover:shadow-2xl">
                        Add to Cart - {product.buyNowSection.price}
                    </button>
                </div>
            </div>
        </section>
    );
}
