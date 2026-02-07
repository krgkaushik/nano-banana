"use client";
import { MotionValue, motion, useTransform } from "framer-motion";
import { Product } from "@/data/products";

interface Props {
    product: Product;
    scrollYProgress: MotionValue<number>;
}

export default function ProductTextOverlays({ product, scrollYProgress }: Props) {
    // Define opacity and y transforms for each section
    // Section 1
    const opacity1 = useTransform(scrollYProgress, [0, 0.15, 0.2], [1, 1, 0]);
    const y1 = useTransform(scrollYProgress, [0, 0.2], [0, -50]);
    const scale1 = useTransform(scrollYProgress, [0, 0.2], [1, 0.9]);

    // Section 2
    const opacity2 = useTransform(scrollYProgress, [0.2, 0.3, 0.45, 0.5], [0, 1, 1, 0]);
    const y2 = useTransform(scrollYProgress, [0.2, 0.3, 0.45, 0.5], [50, 0, 0, -50]);

    // Section 3
    const opacity3 = useTransform(scrollYProgress, [0.5, 0.6, 0.75, 0.8], [0, 1, 1, 0]);
    const y3 = useTransform(scrollYProgress, [0.5, 0.6, 0.75, 0.8], [50, 0, 0, -50]);

    // Section 4
    const opacity4 = useTransform(scrollYProgress, [0.8, 0.9, 1], [0, 1, 1]);
    const y4 = useTransform(scrollYProgress, [0.8, 0.9, 1], [50, 0, 0]);

    return (
        <div className="absolute inset-0 z-20 pointer-events-none flex flex-col justify-center items-center text-center p-4">
            {/* Section 1 */}
            <motion.div
                style={{ opacity: opacity1, y: y1, scale: scale1 }}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-4xl"
            >
                <h1 className="text-6xl md:text-8xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-orange-500 to-pink-500 mb-4 drop-shadow-sm">
                    {product.section1.title}
                </h1>
                <p className="text-2xl md:text-4xl text-gray-700 font-light">
                    {product.section1.subtitle}
                </p>
            </motion.div>

            {/* Section 2 */}
            <motion.div
                style={{ opacity: opacity2, y: y2 }}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-2xl px-4"
            >
                <h2 className="text-4xl md:text-6xl font-extrabold text-[#1a1a1a] mb-6 leading-tight">
                    {product.section2.title}
                </h2>
                <p className="text-xl md:text-2xl text-gray-600 font-medium">
                    {product.section2.subtitle}
                </p>
            </motion.div>

            {/* Section 3 */}
            <motion.div
                style={{ opacity: opacity3, y: y3 }}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-2xl px-4"
            >
                <h2 className="text-4xl md:text-6xl font-extrabold text-[#1a1a1a] mb-6 leading-tight">
                    {product.section3.title}
                </h2>
                <p className="text-xl md:text-2xl text-gray-600 font-medium">
                    {product.section3.subtitle}
                </p>
            </motion.div>

            {/* Section 4 */}
            <motion.div
                style={{ opacity: opacity4, y: y4 }}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-3xl px-4"
            >
                <h2 className="text-5xl md:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-br from-gray-900 to-gray-500 mb-4">
                    {product.section4.title}
                </h2>
                <p className="text-xl md:text-2xl text-gray-500">
                    {product.section4.subtitle}
                </p>
            </motion.div>
        </div>
    );
}
