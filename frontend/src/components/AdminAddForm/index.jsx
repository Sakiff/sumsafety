import React from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import axiosInstance from "../../api/axios";
import { FiX, FiPlus, FiLoader } from "react-icons/fi";
import toast from "react-hot-toast";

const AdminAddForm = ({
  categories,
  productSchema,
  fetchProducts,
  setIsSubmitting,
  isSubmitting,
}) => {
  const handleAddProduct = async (values, { resetForm }) => {
    setIsSubmitting(true);
    const data = new FormData();

    Object.entries(values).forEach(([key, val]) => {
      if (key === "images") {
        for (let i = 0; i < val.length; i++) {
          data.append("images", val[i]);
        }
      } else {
        data.append(key, val);
      }
    });

    try {
      await axiosInstance.post("/products", data, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });
      toast.success("Məhsul əlavə olundu");
      resetForm();
      fetchProducts();
    } catch (err) {
      toast.error(
        err.response?.data?.message || "Əlavə olunarkən xəta baş verdi"
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Formik
      initialValues={{
        title: "",
        description: "",
        category: "",
        images: [],
      }}
      validationSchema={productSchema}
      onSubmit={handleAddProduct}
    >
      {({ values, setFieldValue, errors, touched }) => (
        <div className="bg-white p-6 rounded-lg shadow-md mb-8 border border-gray-100">
          <h2 className="text-xl font-bold text-gray-700 mb-4 pb-2 border-b border-gray-200">
            Yeni məhsul əlavə et
          </h2>
          <Form className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Başlıq
                </label>
                <Field
                  name="title"
                  className={`w-full p-2 border ${
                    errors.title && touched.title
                      ? "border-red-500"
                      : "border-gray-300"
                  } rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500`}
                  placeholder="Məhsul adı"
                />
                <ErrorMessage
                  name="title"
                  component="div"
                  className="text-red-500 text-sm mt-1"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Kateqoriya
                </label>
                <Field
                  as="select"
                  name="category"
                  className={`w-full p-2 border ${
                    errors.category && touched.category
                      ? "border-red-500"
                      : "border-gray-300"
                  } rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500`}
                >
                  <option value="">Kateqoriya seçin</option>
                  {categories.slice(1).map((c) => (
                    <option key={c.value} value={c.value}>
                      {c.label}
                    </option>
                  ))}
                </Field>
                <ErrorMessage
                  name="category"
                  component="div"
                  className="text-red-500 text-sm mt-1"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Açıqlama
              </label>
              <Field
                as="textarea"
                name="description"
                className={`w-full p-2 border ${
                  errors.description && touched.description
                    ? "border-red-500"
                    : "border-gray-300"
                } rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500`}
                placeholder="Məhsul haqqında ətraflı məlumat"
                rows={3}
              />
              <ErrorMessage
                name="description"
                component="div"
                className="text-red-500 text-sm mt-1"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Şəkillər
              </label>
              <div className="flex flex-wrap gap-2 mb-2">
                {values.images.map((image, index) => (
                  <div key={index} className="relative">
                    <img
                      src={URL.createObjectURL(image)}
                      alt={`Preview ${index}`}
                      className="w-20 h-20 object-cover rounded-md border border-gray-200"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        const newImages = [...values.images];
                        newImages.splice(index, 1);
                        setFieldValue("images", newImages);
                      }}
                      className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 hover:bg-red-600"
                    >
                      <FiX size={12} />
                    </button>
                  </div>
                ))}
              </div>
              <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-gray-300 rounded-md cursor-pointer bg-gray-50 hover:bg-gray-100">
                <div className="flex flex-col items-center justify-center pt-5 pb-6">
                  <FiPlus className="w-8 h-8 text-gray-400 mb-2" />
                  <p className="text-sm text-gray-500">
                    Şəkil əlavə et (maksimum 5 şəkil əlavə etmək mümkündür)
                  </p>
                </div>
                <input
                  type="file"
                  onChange={(e) => {
                    const files = Array.from(e.target.files);
                    if (values.images.length + files.length > 5) {
                      toast.error("Maksimum 5 şəkil əlavə edilə bilər");
                      return;
                    }
                    setFieldValue("images", [...values.images, ...files]);
                  }}
                  multiple
                  className="hidden"
                  accept="image/*"
                />
              </label>
              {errors.images && touched.images && (
                <div className="text-red-500 text-sm mt-1">{errors.images}</div>
              )}
            </div>
            <div className="pt-2">
              <button
                type="submit"
                disabled={isSubmitting}
                className="flex items-center justify-center bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-md transition-colors disabled:opacity-70 disabled:cursor-not-allowed w-full md:w-auto"
              >
                {isSubmitting ? (
                  <>
                    <FiLoader className="animate-spin mr-2" />
                    Əlavə olunur...
                  </>
                ) : (
                  "Əlavə et"
                )}
              </button>
            </div>
          </Form>
        </div>
      )}
    </Formik>
  );
};

export default AdminAddForm;
