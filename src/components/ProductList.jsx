
import { useEffect, useMemo, useState } from "react";
import { shallowEqual, useDispatch, useSelector } from "react-redux"; // ← add shallowEqual
import { fetchProducts } from "../Features/products/productSlice";
import ProductCard from "./ProductCard";

export default function ProductList() {
  const dispatch = useDispatch();

  // ← shallowEqual stops unnecessary re-renders
  const viewProducts = useSelector(
    (state) => state.products.products || [],
    shallowEqual
  );
  const isLoading = useSelector((state) => state.products.isLoading);

  const [selectedCategories, setSelectedCategories] = useState([]);
  const [selectedTypes, setSelectedTypes] = useState([]);
  const [showFilter, setShowFilter] = useState(false);
  const [sortBy, setSortBy] = useState("relevant");
  const [search, setSearch] = useState("");

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  const filteredProducts = useMemo(() => {
    let filtered = [...viewProducts];

    if (selectedCategories.length > 0) {
      filtered = filtered.filter((p) =>
        selectedCategories.includes(p.category)
      );
    }

    if (selectedTypes.length > 0) {
      filtered = filtered.filter((p) =>
        selectedTypes.includes(p.subCategory)
      );
    }

    if (search.trim() !== "") {
      filtered = filtered.filter((p) =>
        p.name.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (sortBy === "lowToHigh") {
      filtered.sort((a, b) => a.price - b.price);
    } else if (sortBy === "highToLow") {
      filtered.sort((a, b) => b.price - a.price);
    }

    return filtered;
  }, [viewProducts, selectedCategories, selectedTypes, search, sortBy]);

  const toggleFilter = () => setShowFilter((prev) => !prev);

  const handleCategoryChange = (category) => {
    setSelectedCategories((prev) =>
      prev.includes(category)
        ? prev.filter((c) => c !== category)
        : [...prev, category]
    );
  };

  const handleTypeChange = (type) => {
    setSelectedTypes((prev) =>
      prev.includes(type)
        ? prev.filter((t) => t !== type)
        : [...prev, type]
    );
  };

  if (isLoading) return <p className="text-center mt-10">Loading...</p>;

  console.log("viewProducts:", viewProducts);
console.log("filteredProducts:", filteredProducts);

  return (
    <div className="flex flex-col sm:flex-row gap-6 pt-10 border-t">

      {/* LEFT FILTER SIDEBAR */}
      <div className="sm:w-60">
        <p className="text-xl cursor-pointer sm:cursor-default" onClick={toggleFilter}>
          FILTERS
        </p>

        <div className={`mt-6 space-y-6 ${showFilter ? "block" : "hidden sm:block"}`}>

          <div className="border p-4 rounded-md">
            <p className="mb-3 font-medium text-sm">CATEGORIES</p>
            <div className="flex flex-col gap-2 text-sm text-gray-700">
              {["Men", "Women", "Kids"].map((cat) => (
                <label key={cat} className="flex gap-2">
                  <input
                    type="checkbox"
                    checked={selectedCategories.includes(cat)}
                    onChange={() => handleCategoryChange(cat)}
                  />
                  {cat}
                </label>
              ))}
            </div>
          </div>

          <div className="border p-4 rounded-md">
            <p className="mb-3 font-medium text-sm">TYPE</p>
            <div className="flex flex-col gap-2 text-sm text-gray-700">
              {["Topwear", "Bottomwear", "Winterwear"].map((type) => (
                <label key={type} className="flex gap-2">
                  <input
                    type="checkbox"
                    checked={selectedTypes.includes(type)}
                    onChange={() => handleTypeChange(type)}
                  />
                  {type}
                </label>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* RIGHT CONTENT AREA */}
      <div className="flex-1">

        <div className="flex justify-center mb-6">
          <input
            type="search"
            placeholder="Search products..."
            className="w-full sm:w-1/2 border border-gray-300 px-4 py-2 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-black"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl sm:text-2xl font-medium text-gray-700">
            ALL COLLECTIONS
          </h2>
          <select
            className="border border-gray-300 px-3 py-2 text-sm rounded-md"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="relevant">Sort by: Relevant</option>
            <option value="lowToHigh">Sort by: Low to High</option>
            <option value="highToLow">Sort by: High to Low</option>
          </select>
        </div>

        {filteredProducts.length === 0 ? (
          <p className="text-center text-gray-500 mt-10">No products found.</p>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        )}

      </div>
    </div>
  );
}