import { toast } from "react-hot-toast";
import { Formik, Form, Field, ErrorMessage } from "formik";
import { FiX, FiPlus, FiLoader } from "react-icons/fi";

const AdminEditForm = ({
  initialEditValues,
  productSchema,
  handleEditSubmit,
  categories,
  isSubmitting,
  setIsModalOpen,
  handleDeleteImage,
}) => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center border-b border-gray-200 p-4 sticky top-0 bg-white z-10">
          <h3 className="text-xl font-bold text-gray-800">
            Məhsulu redaktə et
          </h3>
          <button
            onClick={() => setIsModalOpen(false)}
            className="text-gray-500 hover:text-gray-700"
          >
            <FiX size={24} />
          </button>
        </div>
        <Formik
          initialValues={initialEditValues}
          validationSchema={productSchema}
          onSubmit={handleEditSubmit}
        >
          {({ values, setFieldValue, errors, touched }) => (
            <Form className="p-4 space-y-4">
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
                  rows={4}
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
                  {/* Existing images */}
                  {values.imageUrls?.map((url, index) => (
                    <div key={`existing-${index}`} className="relative">
                      <img
                        src={url}
                        alt={`Preview ${index}`}
                        className="w-20 h-20 object-cover rounded-md border border-gray-200"
                      />
                      <button
                        type="button"
                        onClick={() =>
                          handleDeleteImage(index, true, setFieldValue, values)
                        }
                        className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 hover:bg-red-600"
                      >
                        <FiX size={12} />
                      </button>
                    </div>
                  ))}

                  {/* Newly added images */}
                  {values.images?.map((image, index) => (
                    <div key={`new-${index}`} className="relative">
                      <img
                        src={
                          image instanceof File
                            ? URL.createObjectURL(image)
                            : image
                        }
                        alt={`New preview ${index}`}
                        className="w-20 h-20 object-cover rounded-md border border-gray-200"
                      />
                      <button
                        type="button"
                        onClick={() =>
                          handleDeleteImage(index, false, setFieldValue, values)
                        }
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
                    <p className="text-sm text-gray-500">Yeni şəkil əlavə et</p>
                  </div>
                  <input
                    type="file"
                    onChange={(e) => {
                      const files = Array.from(e.target.files);
                      if (
                        (values.images?.length || 0) +
                          (values.imageUrls?.length || 0) +
                          files.length >
                        5
                      ) {
                        toast.error("Maksimum 5 şəkil əlavə edilə bilər");
                        return;
                      }
                      setFieldValue("images", [
                        ...(values.images || []),
                        ...files,
                      ]);
                    }}
                    multiple
                    className="hidden"
                    accept="image/*"
                  />
                </label>
                {errors.images && touched.images && (
                  <div className="text-red-500 text-sm mt-1">
                    {errors.images}
                  </div>
                )}
              </div>
              <div className="flex justify-end space-x-3 pt-4 border-t border-gray-200">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50 transition-colors"
                >
                  Ləğv et
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex items-center justify-center px-4 py-2 bg-blue-600 rounded-md text-white hover:bg-blue-700 transition-colors disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <>
                      <FiLoader className="animate-spin mr-2" />
                      Yenilənir...
                    </>
                  ) : (
                    "Yenilə"
                  )}
                </button>
              </div>
            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
};

export default AdminEditForm;
