import { useState, useEffect } from "react";
import Product from './Product';

const Productslist = () => {
	const [products, setProducts] = useState([]);
	async function getProducts() {
		const req = await fetch("https://fakestoreapi.com/products");
		const res = await req.json();
		setProducts(res);
	}

	useEffect(() => {
		getProducts();
	}, []);

	return (
		<div className="w-[90%] w-max-[1200px] mx-auto grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 py-10">
			{products.map((product) => (
				<Product key={product.id} product={product} />
			))}
		</div>
	);
};

export default Productslist;
