var listProducts = [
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
function getFinalPrice(product) {
    if (product.discount) {
        return product.price * (1 - product.discount);
    }
    return product.price;
}
function printProductInfo(product) {
    var finalPrice = getFinalPrice(product);
    console.log("S\u1EA3n ph\u1EA9m: ".concat(product.name));
    console.log("Danh m\u1EE5c: ".concat(product.category.name, " (").concat(product.category.id, ")"));
    console.log("Gi\u00E1 g\u1ED1c: ".concat(product.price.toLocaleString('vi-VN'), " VND"));
    console.log("Gi\u1EA3m gi\u00E1: ".concat(product.discount ? (product.discount * 100) + '%' : 'Không có'));
    console.log("Gi\u00E1 sau gi\u1EA3m: ".concat(finalPrice.toLocaleString('vi-VN'), " VND"));
    console.log('---');
}
listProducts.forEach(function (product) {
    printProductInfo(product);
});
