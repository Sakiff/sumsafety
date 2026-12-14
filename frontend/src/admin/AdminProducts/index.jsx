import { departments, inDepartment } from "../../storefront/taxonomy";
import { useEffect, useState } from "react";
import toast, { Toaster } from "react-hot-toast";
import axiosInstance from "../../api/axios";
import { FiLoader } from "react-icons/fi";
import * as Yup from "yup";

import AdminSearch from "../../components/AdminSearch";
import AdminAddForm from "../../components/AdminAddForm";
import AdminProductsSection from "../../components/AdminProductsSection";
import AdminEditForm from "../../components/AdminEditForm";
import AdminDeleteModal from "../../components/AdminDeleteModal";

const categories = [
  { label: "Hamısı", value: "all" },
  ...departments.flatMap(group => [
    { label: group.az, value: group.id },
    ...group.subs.map(sub => ({ label: group.az + " · " + sub.az, value: group.id + "/" + sub.id })),
  ]),
  { label: "Kostyumlar", value: "kostyumlar" },
  { label: "Eynəklər", value: "eynekler" },
  { label: "Papaqlar", value: "papaqlar" },
  { label: "Qulaqlıqlar", value: "qulaqliqlar" },
  { label: "Ayaqqabılar", value: "ayaqqabilar" },
  { label: "Kurtkalar", value: "kurtkalar" },
  { label: "Əlcəklər", value: "elcekler" },
  { label: "Nişanlar və kəmərlər", value: "nisanlar" },
  { label: "Köynəklər", value: "koynekler" },
  { label: "Mühafizə və tibb geyimləri", value: "muhafize" },
  { label: "Jiletlər və aşbaz geyimləri", value: "jiletler" },
];

const productSchema = Yup.object().shape({
  title: Yup.string()
    .min(3, "Başlıq çox qısadır (minimum 3 simvol)")
    .max(100, "Başlıq çox uzundur (maksimum 100 simvol)")
    .required("Başlıq tələb olunur"),
  description: Yup.string()
    .max(1000, "Açıqlama çox uzundur (maksimum 500 simvol)")
    .required("Açıqlama tələb olunur"),
  category: Yup.string().required("Kateqoriya tələb olunur"),
  images: Yup.array().max(5, "Maksimum 5 şəkil əlavə edilə bilər"),
});

const AdminProducts = () => {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [filterCategory, setFilterCategory] = useState("all");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [productToDelete, setProductToDelete] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [initialEditValues, setInitialEditValues] = useState(null);
  const [deletedImages, setDeletedImages] = useState([]);

  const fetchProducts = async () => {
    setIsLoading(true);
    try {
      const res = await axiosInstance.get("/products");
      setProducts(res.data);
    } catch {
      toast.error("Məhsullar alınmadı");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleDeleteClick = (product) => {
    setProductToDelete(product);
    setIsDeleteModalOpen(true);
  };

  const handleDelete = async () => {
    try {
      await axiosInstance.delete(`/products/${productToDelete._id}`);
      toast.success("Silindi");
      fetchProducts();
    } catch (err) {
      toast.error(err.response?.data?.message || "Silinərkən xəta baş verdi");
    } finally {
      setIsDeleteModalOpen(false);
      setProductToDelete(null);
    }
  };

  const handleEditSubmit = async (values) => {
    setIsSubmitting(true);
    const data = new FormData();

    // Append basic fields
    data.append("title", values.title);
    data.append("description", values.description);
    data.append("category", values.category);

    // Append new images (only files)
    for (let i = 0; i < values.images?.length || 0; i++) {
      if (values.images[i] instanceof File) {
        data.append("images", values.images[i]);
      }
    }

    // Append deleted image URLs
    deletedImages.forEach((url) => {
      data.append("deletedImages", url);
    });

    try {
      await axiosInstance.put(`/products/${values._id}`, data, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });
      toast.success("Məhsul yeniləndi");
      setIsModalOpen(false);
      setDeletedImages([]);
      fetchProducts();
    } catch (err) {
      toast.error(err.response?.data?.message || "Yenilənərkən xəta baş verdi");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleEditClick = (product) => {
    setInitialEditValues({
      _id: product._id,
      title: product.title,
      description: product.description,
      category: product.category,
      images: [],
      imageUrls: product.imageUrls || [],
    });
    setDeletedImages([]);
    setIsModalOpen(true);
  };

  const handleDeleteImage = (index, isExisting, setFieldValue, values) => {
    if (isExisting) {
      const newImageUrls = [...values.imageUrls];
      const deletedUrl = newImageUrls.splice(index, 1)[0];
      setDeletedImages((prevDeleted) => [...prevDeleted, deletedUrl]);
      setFieldValue("imageUrls", newImageUrls);
    } else {
      const newImages = [...values.images];
      newImages.splice(index, 1);
      setFieldValue("images", newImages);
    }
  };

  const department = departments.find(group => group.id === filterCategory);
  const filteredProducts = products.filter((p) => {
    const matchSearch = p.title.toLowerCase().includes(search.toLowerCase());
    const matchCat = filterCategory === "all" || p.category === filterCategory || (department && inDepartment(p, department));
    return matchSearch && matchCat;
  });

  const getCategoryLabel = (value) => {
    const category = categories.find((c) => c.value === value);
    return category ? category.label : value;
  };

  return (
    <div className="max-w-7xl mx-auto py-6 px-4">
      <Toaster position="top-right" />

      {/* Header */}
      <div className="sum-admin__heading">
        <h1>Məhsullar</h1>
      </div>

      {/* Add Product Form */}
      <AdminAddForm
        categories={categories}
        fetchProducts={fetchProducts}
        isSubmitting={isSubmitting}
        productSchema={productSchema}
        setIsSubmitting={setIsSubmitting}
      />

      {/* Filter */}
      <AdminSearch
        categories={categories}
        filterCategory={filterCategory}
        search={search}
        setFilterCategory={setFilterCategory}
        setSearch={setSearch}
      />
      {/* Products */}
      {isLoading ? (
        <div className="flex justify-center items-center h-64">
          <FiLoader className="animate-spin text-4xl text-blue-500" />
        </div>
      ) : (
        <AdminProductsSection
          filteredProducts={filteredProducts}
          getCategoryLabel={getCategoryLabel}
          handleDeleteClick={handleDeleteClick}
          handleEditClick={handleEditClick}
        />
      )}

      {/* Edit Modal */}
      {isModalOpen && initialEditValues && (
        <AdminEditForm
          handleEditSubmit={handleEditSubmit}
          initialEditValues={initialEditValues}
          productSchema={productSchema}
          categories={categories}
          isSubmitting={isSubmitting}
          setIsModalOpen={setIsModalOpen}
          handleDeleteImage={handleDeleteImage}
        />
      )}

      {/* Delete Confirmation Modal */}
      {isDeleteModalOpen && (
        <AdminDeleteModal
          handleDelete={handleDelete}
          productToDelete={productToDelete}
          setIsDeleteModalOpen={setIsDeleteModalOpen}
        />
      )}
    </div>
  );
};

export default AdminProducts;
