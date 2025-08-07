interface Category {
    id: string;
    name: string;
}

interface Product {
    id: string;
    name: string;
    price: number;
    discount?: number;
    category: Category;
}

const listProducts: Product[] = [
    {
        id: "1",
        name: "Iphone 14 Pro Max",
        price: 30000000,
        discount: 0.1,
        category: { id: "C001", name: "Điện thoại" }
    },
    {
        id: "2",
        name: "Iphone 14 Pro",
        price: 25000000,
        discount: 0.05,
        category: { id: "C001", name: "Điện thoại" }
    },
    {
        id: "3",
        name: "Iphone 14",
        price: 20000000,
        category: { id: "C001", name: "Điện thoại" }
    }
];

function getFinalPrice(product: Product): number {
    if (product.discount) {
        return product.price * (1 - product.discount);
    }
    return product.price;
}

function printProductInfo(product: Product): void {
    const finalPrice = getFinalPrice(product);
    console.log(`Sản phẩm: ${product.name}`);
    console.log(`Danh mục: ${product.category.name} (${product.category.id})`);
    console.log(`Giá gốc: ${product.price.toLocaleString('vi-VN')} VND`);
    console.log(`Giảm giá: ${product.discount ? (product.discount * 100) + '%' : 'Không có'}`);
    console.log(`Giá sau giảm: ${finalPrice.toLocaleString('vi-VN')} VND`);
    console.log('---');
}

listProducts.forEach(product => {
    printProductInfo(product);
});