import { useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import toast, { Toaster } from "react-hot-toast";
import axiosInstance from "../../api/axios";

const validationSchema = Yup.object().shape({
  currentPassword: Yup.string().required("Cari parol vacibdir"),
  newPassword: Yup.string()
    .min(6, "Yeni parol ən azı 6 simvol olmalıdır")
    .required("Yeni parol vacibdir"),
  confirmPassword: Yup.string()
    .oneOf([Yup.ref("newPassword"), null], "Parollar uyğun deyil")
    .required("Təkrar parol vacibdir"),
});

const Settings = () => {
  const [showPasswords, setShowPasswords] = useState(false);

  const handleSubmit = async (values, { resetForm }) => {
    try {
      await axiosInstance.post("/auth/change-password", {
        currentPassword: values.currentPassword,
        newPassword: values.newPassword,
      });
      toast.success("Parol uğurla dəyişdirildi");
      resetForm();
    } catch (error) {
      toast.error(error.response?.data?.message || "Xəta baş verdi");
    }
  };

  return (
    <div className="sum-admin__settings">
      <Toaster position="top-right" />
      <h1>Parolu dəyiş</h1>

      <Formik
        initialValues={{
          currentPassword: "",
          newPassword: "",
          confirmPassword: "",
        }}
        validationSchema={validationSchema}
        onSubmit={handleSubmit}
      >
        {({ isSubmitting }) => (
          <Form className="space-y-4">
            {[
              { name: "currentPassword", label: "Cari parol" },
              { name: "newPassword", label: "Yeni parol" },
              { name: "confirmPassword", label: "Yeni parolu təkrar et" },
            ].map(({ name, label }) => (
              <div key={name}>
                <label htmlFor={name} className="block text-sm font-medium text-gray-700 mb-1">
                  {label}
                </label>
                <Field
                  id={name}
                  name={name}
                  type={showPasswords ? "text" : "password"}
                  className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
                <ErrorMessage
                  name={name}
                  component="div"
                  className="text-red-500 text-sm mt-1"
                />
              </div>
            ))}

            <div className="flex items-center space-x-2 pt-2">
              <Field
                type="checkbox"
                id="showPassword"
                name="showPassword"
                checked={showPasswords}
                onChange={() => setShowPasswords(!showPasswords)}
              />
              <label htmlFor="showPassword" className="text-sm text-gray-700">Parolları göstər</label>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="sum-admin__action"
            >
              {isSubmitting ? "Dəyişdirilir..." : "Parolu dəyiş"}
            </button>
          </Form>
        )}
      </Formik>
    </div>
  );
};

export default Settings;
