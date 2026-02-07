"use client";
import React from 'react';
import { motion } from 'framer-motion';
import { Product } from '@/data/products';
import { Droplets, ShieldCheck, ThermometerSnowflake } from 'lucide-react';

export default function Freshness({ product }: { product: Product }) {
    return (
        <section className="py-24 px-6 bg-gray-50">
            <div className="max-w-4xl mx-auto text-center">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    className="text-3xl md:text-5xl font-bold mb-8 text-gray-900"
                >
                    {product.freshnessSection.title}
                </motion.h2>
                <motion.p
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ delay: 0.2 }}
                    className="text-lg text-gray-600 mb-12"
                >
                    {product.freshnessSection.description}
                </motion.p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="flex flex-col items-center">
                        <div className="w-16 h-16 rounded-full bg-blue-100 text-blue-500 flex items-center justify-center mb-4">
                            <ThermometerSnowflake size={32} />
                        </div>
                        <h3 className="font-bold mb-2">Cold Pressed</h3>
                        <p className="text-sm text-gray-500">Never heated, preserving all nutrients.</p>
                    </div>
                    <div className="flex flex-col items-center">
                        <div className="w-16 h-16 rounded-full bg-green-100 text-green-500 flex items-center justify-center mb-4">
                            <ShieldCheck size={32} />
                        </div>
                        <h3 className="font-bold mb-2">HPP Protected</h3>
                        <p className="text-sm text-gray-500">Pressure, not heat, for safety.</p>
                    </div>
                    <div className="flex flex-col items-center">
                        <div className="w-16 h-16 rounded-full bg-orange-100 text-orange-500 flex items-center justify-center mb-4">
                            <Droplets size={32} />
                        </div>
                        <h3 className="font-bold mb-2">Zero Oxidation</h3>
                        <p className="text-sm text-gray-500">Sealed instantly to lock in flavor.</p>
                    </div>
                </div>
            </div>
        </section>
    );
}
