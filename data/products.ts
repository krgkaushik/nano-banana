export interface Product {
    id: string;
    name: string;
    subName: string;
    price: string;
    description: string;
    folderPath: string;
    themeColor: string;
    gradient: string;
    features: string[];
    stats: { label: string; val: string }[];
    section1: { title: string; subtitle: string };
    section2: { title: string; subtitle: string };
    section3: { title: string; subtitle: string };
    section4: { title: string; subtitle: string };
    detailsSection: { title: string; description: string; imageAlt: string };
    freshnessSection: { title: string; description: string };
    buyNowSection: {
        price: string;
        unit: string;
        processingParams: string[];
        deliveryPromise: string;
        returnPolicy: string;
    };
}

export const products: Product[] = [
    {
        id: "mango",
        name: "Nike",
        subName: "Pure Speed.",
        price: "₹18,995",
        description: "Zoom Air - Flyknit - Carbon Fiber",
        folderPath: "/images/mango",
        themeColor: "#FFB74D",
        gradient: "linear-gradient(135deg, #FFB74D 0%, #FFA726 100%)",
        features: ["Zoom Air Units", "Atomknit Upper", "ZoomX Foam"],
        stats: [{ label: "Weight", val: "174g" }, { label: "Return", val: "85%" }, { label: "Drop", val: "8mm" }],
        section1: { title: "Nike", subtitle: "Break Barriers." },
        section2: { title: "Bursting with innovation.", subtitle: "Precision-engineered Zoom Air units, rigorously tested for the world's best athletes." },
        section3: { title: "Performance-packed design.", subtitle: "A propulsive energy return that pushes your limits and speed instantly." },
        section4: { title: "Built for speed, not just hype.", subtitle: "Experience the responsive snap and lightweight feel that only true tech can deliver." },
        detailsSection: {
            title: "Alphafly 3",
            description: "Fine-tuned for marathon speed, the Alphafly 3 pushes you beyond what you thought possible. Two Air Zoom units power every step, while the full-length Flyplate acts as a springboard to launch you forward.",
            imageAlt: "Nike Alphafly Details"
        },
        freshnessSection: {
            title: "Lab Tested",
            description: "Every prototype is rigorously tested in the Nike Sport Research Lab. We analyze runner data to minimize energy loss and maximize propulsion, ensuring you get the most efficient ride."
        },
        buyNowSection: {
            price: "₹18,995",
            unit: "pair",
            processingParams: ["Carbon Plated", "Race Ready", "World Record Holder"],
            deliveryPromise: "Free delivery for members. Arrives in 3-5 business days.",
            returnPolicy: "60-day wear test. Not feeling it? Return it, no questions asked."
        }
    },
    {
        id: "chocolate",
        name: "Converse",
        subName: "Classic Cool.",
        price: "₹4,999",
        description: "Canvas - Rubber - Chuck 70",
        folderPath: "/images/chocolate",
        themeColor: "#8D6E63",
        gradient: "linear-gradient(135deg, #8D6E63 0%, #5D4037 100%)",
        features: ["Premium Canvas", "Ortholite Insole", "Vintage Patch"],
        stats: [{ label: "Style", val: "100%" }, { label: "Heritage", val: "1970" }, { label: "Color", val: "Brown" }],
        section1: { title: "Converse", subtitle: "Pure expression." },
        section2: { title: "Bursting with street soul.", subtitle: "Heavyweight canvas and vulcanized rubber, perfectly aged under the city lights." },
        section3: { title: "Style-packed legacy.", subtitle: "A creative blank canvas that defines your individual look instantly." },
        section4: { title: "Made from canvas, not plastic.", subtitle: "Trust the rugged durability and timeless grit that only an original can deliver." },
        detailsSection: {
            title: "Chuck 70",
            description: "The Chuck 70 is built from the original 1970s design, with premium materials and an extraordinary attention to detail. We added an extra cushy insole for arch support and stability, and used wing tongue stitching on 12oz canvas for durability.",
            imageAlt: "Converse Details"
        },
        freshnessSection: {
            title: "Timeless Craft",
            description: "We honor our heritage by maintaining the classic vulcanization process. This heat-treatment bonds the rubber sole to the canvas upper, creating a durable bond that has stood the test of time for over a century."
        },
        buyNowSection: {
            price: "₹4,999",
            unit: "pair",
            processingParams: ["Vintage Canvas", "High Top", "Rubber Sole"],
            deliveryPromise: "Standard shipping available. Free returns on all orders.",
            returnPolicy: "30-day return policy. Keep it fresh."
        }
    },
    {
        id: "pomegranate",
        name: "Jordan",
        subName: "Take Flight.",
        price: "₹19,295",
        description: "Leather - Air - Legacy",
        folderPath: "/images/pomegranate",
        themeColor: "#E57373",
        gradient: "linear-gradient(135deg, #E57373 0%, #C62828 100%)",
        features: ["Full-Grain Leather", "Air Cushioning", "Iconic Wings"],
        stats: [{ label: "Icon", val: "MJ23" }, { label: "Comfort", val: "Max" }, { label: "Hype", val: "100%" }],
        section1: { title: "Jordan", subtitle: "Pure flight." },
        section2: { title: "Legend-packed attitude.", subtitle: "An undeniable confidence boost that elevates your game and style instantly." },
        section3: { title: "Crafted for icons, not imitators.", subtitle: "Own the premium quality and court dominance that only the Jumpman can deliver." },
        section4: { title: "Bursting with greatness.", subtitle: "Premium tumbled leather and iconic silhouettes, forged in the heat of the playoffs." },
        detailsSection: {
            title: "Air Jordan 1",
            description: "The one that started it all. The Air Jordan 1 Low brings the history and heritage of Michael Jordan to the streets. Premium materials and the encapsulated Air unit in the heel give you the quality and comfort you expect.",
            imageAlt: "Jordan Details"
        },
        freshnessSection: {
            title: "Court Ready",
            description: "From the hardwood to the concrete, the Air Jordan is designed to perform. We use high-quality leather that breaks in beautifully over time, ensuring your kicks look better with every wear."
        },
        buyNowSection: {
            price: "₹19,295",
            unit: "pair",
            processingParams: ["Retro High", "Og Colorway", "Limited Drop"],
            deliveryPromise: "Secure shipping in double-boxed packaging.",
            returnPolicy: "Final sale for limited releases. Verify size before purchase."
        }
    }
];
