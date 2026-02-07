"use client";
import React from 'react';
import { motion } from 'framer-motion';
import { Product } from '@/data/products';

export default function ProductDetails({ product }: { product: Product }) {
    return (
        <section className="py-24 px-6 max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
                className="relative h-[400px] md:h-[600px] rounded-3xl overflow-hidden shadow-2xl bg-gray-100"
            >
                {/* Placeholder for Detail Image since we only have sequence */}
                <div className="absolute inset-0 flex items-center justify-center bg-gray-200 text-gray-400">
                    <span className="text-sm uppercase tracking-widest">{product.detailsSection.imageAlt}</span>
                </div>
                {/* If user puts an image here: <img src={`${product.folderPath}/detail.jpg`} ... /> */}
            </motion.div>

            <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                viewport={{ once: true }}
            >
                <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900">{product.detailsSection.title}</h2>
                <div className="w-20 h-2 bg-linear-to-r from-orange-400 to-pink-500 rounded-full mb-8" />
                <p className="text-lg text-gray-600 leading-relaxed mb-8">
                    {product.detailsSection.description}
                </p>

                <div className="grid grid-cols-3 gap-4">
                    {product.stats.map((stat, idx) => (
                        <div key={idx} className="bg-white/50 backdrop-blur p-4 rounded-xl border border-gray-100 text-center">
                            <div className="text-2xl font-bold text-gray-800">{stat.val}</div>
                            <div className="text-xs text-gray-500 uppercase tracking-wide mt-1">{stat.label}</div>
                        </div>
                    ))}
                </div>
            </motion.div>
        </section>
    );
}
