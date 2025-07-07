import { FiX } from "react-icons/fi";

const AdminDeleteModal = ({
  productToDelete,
  handleDelete,
  setIsDeleteModalOpen,
}) => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-md">
        <div className="p-6">
          <div className="flex justify-between items-start mb-4">
            <h3 className="text-lg font-bold text-gray-800">Məhsulu sil</h3>
            <button
              onClick={() => setIsDeleteModalOpen(false)}
              className="text-gray-500 hover:text-gray-700"
            >
              <FiX size={24} />
            </button>
          </div>
          <p className="text-gray-600 mb-6">
            <span className="font-semibold">{productToDelete?.title}</span> adlı
            məhsulu silmək istədiyinizə əminsiniz? Bu əməliyyat geri alına
            bilməz.
          </p>
          <div className="flex justify-end space-x-3">
            <button
              onClick={() => setIsDeleteModalOpen(false)}
              className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50 transition-colors"
            >
              Ləğv et
            </button>
            <button
              onClick={handleDelete}
              className="px-4 py-2 bg-red-600 rounded-md text-white hover:bg-red-700 transition-colors"
            >
              Sil
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDeleteModal;
