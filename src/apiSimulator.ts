
interface Product {
    id: number;
    name: string;
    price: number;
}

interface Review {
    productId: number;
    reviewer: string;
    comment: string;
}

interface SalesReport {
    totalSales: number;
    unitsSold: number;
    averagePrice: number;
}

class NetworkError extends Error {
    constructor(message: string) {
        super(message);
        this.name = "NetworkError";
    }
}

class DataError extends Error {
    constructor(message: string) {
        super(message);
        this.name = "DataError";
    }
}

export const fetchProductCatalog = (): Promise<Product[]> => {
    return new Promise((resolve, reject) => {
    setTimeout(() => {
        if (Math.random() < 0.8) {
        resolve([
            { id: 1, name: "Essence Mascara Lash Princess", price: 9.99},
            { id: 2, name: "cheese", price: 4.99},
            { id: 3, name: "candle wax", price: 1.99}
        ])
        } else {
        reject("Failed to fetch product catalog");
        }
    }, 1000);
    });
};

export const fetchProductReviews = (productId: number): Promise<Review[]> => {
    return new Promise((resolve, reject) => {
       setTimeout(() => {
        if (Math.random() < 0.8) {
        const reviews = [
            { productId: 1, reviewer: 'Bill', comment: 'cool beans' },
            { productId: 2, reviewer: 'Will', comment: 'cooler beans' },
            { productId: 3, reviewer: 'Jill', comment: 'coolest beans' },
        ];
        resolve(reviews.filter((review) => review.productId === productId));
        } else {
        reject(new DataError(`Failed to fetch reviews for product ID ${productId}`));
        }
    }, 1500);
    });
} 

export const fetchSalesReport = (): Promise<SalesReport> => {
    return new Promise((resolve, reject) => {
       setTimeout(() => {
        if (Math.random() < 0.8) {
        resolve({
            totalSales: 1000000,
            unitsSold: 300000,
            averagePrice: 3.33
        });
        } else {
        reject(new NetworkError("Failed to fetch sales report"));
        }
    }, 1000);
    });
}