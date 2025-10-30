
export interface Product {
    id: number;
    name: string;
    price: number;
}

export interface Review {
    productId: number;
    reviewer: string;
    comment: string;
}

export interface SalesReport {
    totalSales: number;
    unitsSold: number;
    averagePrice: number;
}

export class NetworkError extends Error {
    constructor(message: string) {
        super(message);
        this.name = "NetworkError";
    }
}

export class DataError extends Error {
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

    export const apiSim = async (): Promise<void> => {
    try {
        console.log("Fetching products...");
        const products: Product[] = await fetchProductCatalog();
        console.log(`Product Catalog: ${products}`);

        for ( const product of products) {
            try {
                const reviews: Review[] = await fetchProductReviews(product.id);
                console.log(`Reviews for ${product.name}: ${reviews}`);
            } catch (error: any) {
                console.error(`Error fetching reviews for ${product.name} with id: ${product.id}.`)
            }
        }

        const salesReport = await fetchSalesReport();
        console.log(`Sales Report: ${salesReport}`);

    } catch (error: any) {
        if (error instanceof DataError) {
            console.error(`Data Error: ${error.message}`);
        } else if (error instanceof NetworkError) {
            console.error(`Network Error: ${error.message}`);
        } else {
            console.error(`An unexpected error occurred: ${error.message}`);
        }
    } finally {
        console.log('Nothing left to call!')
    }
}
