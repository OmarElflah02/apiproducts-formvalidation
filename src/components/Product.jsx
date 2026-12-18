import { HugeiconsIcon } from "@hugeicons/react";
import { StarIcon, FavouriteIcon } from "@hugeicons/core-free-icons";

const Product = ({ product }) => {
	return (
		<div className="card bg-white rounded-2xl shadow-md p-5 duration-300 hover:-translate-y-2 transition transform">
			<div className="bg-[#f8f8f8] rounded-xl p-6 flex items-center justify-center relative">
				<div className="absolute top-3 right-3 bg-white w-10 h-10 rounded-full shadow flex items-center justify-center cursor-pointer">
					<HugeiconsIcon icon={FavouriteIcon} className="text-red-500 size-4" />
				</div>
				<img src={product.image} alt={product.title} className="h-44 object-contain" />
			</div>
			<div className="mt-4">
				<div className="flex items-start justify-between gap-4">
					<h2 className="text-lg font-semibold">{product.title}</h2>
					<div className="flex items-center gap-2 text-sm text-gray-600">
						<HugeiconsIcon icon={StarIcon} className="text-[#2f9d8f] size-4" />
						<span>{product.rating?.rate || 0}</span>
					</div>
				</div>
				<p className="text-gray-500 text-sm mt-3 line-clamp-3">{product.description}</p>
				<div className="flex items-center justify-between mt-4">
					<div className="text-xl font-bold">${product.price}</div>
					<button className="border-2 border-[#2f9d8f] text-[#2f9d8f] px-4 py-2 rounded-full text-sm font-semibold hover:bg-[#2f9d8f] hover:text-white transition">Add to cart</button>
				</div>
			</div>
		</div>
	);
};

export default Product;
