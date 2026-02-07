"use client";
import React, { useRef, useEffect, useState, useCallback } from 'react';
import { useScroll, useSpring, useMotionValueEvent } from 'framer-motion';
import { Product } from '@/data/products';
import ProductTextOverlays from './ProductTextOverlays';

interface Props {
    product: Product;
}

export default function ProductBottleScroll({ product }: Props) {
    const containerRef = useRef<HTMLDivElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [images, setImages] = useState<HTMLImageElement[]>([]);

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ['start start', 'end end']
    });

    const smoothProgress = useSpring(scrollYProgress, {
        mass: 0.2,
        stiffness: 80,
        damping: 25,
        restDelta: 0.0001
    });

    // Preload Images
    useEffect(() => {
        let mounted = true;
        const loadedImages: HTMLImageElement[] = [];

        const preload = async () => {
            const promises = [];
            for (let i = 1; i <= 120; i++) {
                const img = new Image();
                const src = `${product.folderPath}/${i}.jpg`;
                img.src = src;
                promises.push(
                    new Promise((resolve) => {
                        img.onload = () => resolve(true);
                        img.onerror = () => {
                            console.warn(`Failed to load image: ${src}`);
                            resolve(false);
                        };
                    })
                );
                loadedImages.push(img);
            }

            await Promise.all(promises);
            if (mounted) {
                setImages(loadedImages);
            }
        };

        preload();
        return () => { mounted = false; };
    }, [product.folderPath]);

    const drawFrame = useCallback((index: number) => {
        if (!canvasRef.current || images.length === 0) return;

        const ctx = canvasRef.current.getContext('2d');
        if (!ctx) return;

        // Clamp index
        const frameIndex = Math.min(119, Math.max(0, Math.floor(index)));
        const img = images[frameIndex];
        if (!img) return;

        const canvas = canvasRef.current;
        const w = canvas.width;
        const h = canvas.height;

        const width = window.innerWidth;
        const height = window.innerHeight;

        ctx.clearRect(0, 0, width, height);

        // Calculate aspect ratio to cover (object-fit: cover)
        const imgAspect = img.width / img.height;
        const canvasAspect = width / height;

        let drawW, drawH;

        if (canvasAspect > imgAspect) {
            drawW = width;
            drawH = width / imgAspect;
        } else {
            drawH = height;
            drawW = height * imgAspect;
        }

        const x = (width - drawW) / 2;
        const y = (height - drawH) / 2; // Center vertically

        if (img.complete && img.naturalWidth > 0) {
            ctx.drawImage(img, x, y, drawW, drawH);
        }
    }, [images]);

    // Handle Resize
    useEffect(() => {
        const handleResize = () => {
            if (canvasRef.current) {
                // Set actual canvas size to avoid blurring on high-DPI screens
                const dpr = window.devicePixelRatio || 1;
                canvasRef.current.width = window.innerWidth * dpr;
                canvasRef.current.height = window.innerHeight * dpr;

                const ctx = canvasRef.current.getContext('2d');
                if (ctx) ctx.scale(dpr, dpr);

                // Redraw current frame
                const currentProgress = smoothProgress.get();
                drawFrame(currentProgress * 119);
            }
        };

        window.addEventListener('resize', handleResize);
        handleResize(); // Initial size

        return () => window.removeEventListener('resize', handleResize);
    }, [smoothProgress, drawFrame]); // Re-bind if images change to ensure redraw

    // Draw on scroll
    useMotionValueEvent(smoothProgress, "change", (latest) => {
        drawFrame(latest * 119);
    });

    // Initial draw when images load
    useEffect(() => {
        if (images.length > 0) {
            drawFrame(0);
        }
    }, [images, drawFrame]); // eslint-disable-line react-hooks/exhaustive-deps

    return (
        <div ref={containerRef} className="relative h-[500vh]">
            <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center">
                <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
                <ProductTextOverlays product={product} scrollYProgress={smoothProgress} />
            </div>
        </div>
    );
}
