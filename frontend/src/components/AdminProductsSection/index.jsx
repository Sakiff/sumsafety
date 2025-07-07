import { FiEdit, FiTrash2 } from "react-icons/fi";

const AdminProductsSection = ({
  filteredProducts,
  handleEditClick,
  handleDeleteClick,
  getCategoryLabel,
}) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {filteredProducts.map((p) => (
        <div
          key={p._id}
          className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow border border-gray-100"
        >
          <div className="relative h-48 overflow-hidden">
            <img
              src={p.imageUrls[0]}
              alt={p.title}
              className="w-full h-full object-contain"
            />
            <div className="absolute top-2 right-2 flex space-x-1">
              <button
                onClick={() => handleEditClick(p)}
                className="bg-blue-500 text-white p-2 rounded-full hover:bg-blue-600 transition-colors"
              >
                <FiEdit size={16} />
              </button>
              <button
                onClick={() => handleDeleteClick(p)}
                className="bg-red-500 text-white p-2 rounded-full hover:bg-red-600 transition-colors"
              >
                <FiTrash2 size={16} />
              </button>
            </div>
          </div>
          <div className="p-4">
            <h3 className="text-lg font-semibold text-gray-800 mb-1">
              {p.title}
            </h3>
            <p className="text-sm text-blue-600 font-medium mb-2">
              {getCategoryLabel(p.category)}
            </p>
            <p className="text-sm text-gray-600 line-clamp-2">
              {p.description}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default AdminProductsSection;
