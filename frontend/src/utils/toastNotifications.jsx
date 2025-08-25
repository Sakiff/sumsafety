// src/utils/toastNotifications.jsx
import { motion } from "framer-motion";
import toast from "react-hot-toast";
import { FiCheckCircle, FiAlertCircle, FiRefreshCw } from "react-icons/fi";

export const showSuccessToast = () => {
  toast.custom(
    (t) => {
      // 1.5s sonra avtomatik bağla
      setTimeout(() => toast.dismiss(t.id), 1500);

      return (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, x: 20 }}
          className="max-w-md w-full bg-white shadow-lg rounded-lg pointer-events-auto overflow-hidden"
        >
          <div className="p-4">
            <div className="flex items-start">
              <div className="flex-shrink-0 pt-0.5 text-green-500">
                <FiCheckCircle className="text-xl" />
              </div>
              <div className="ml-3 flex-1">
                <p className="text-sm font-medium text-gray-900">
                  Giriş uğurlu oldu!
                </p>
                <p className="mt-1 text-sm text-gray-500">
                  Admin panelinə yönləndirilirsiniz...
                </p>
                <div className="mt-2 ml-9 mr-1 h-1.5 bg-gray-200 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ scaleX: 1 }}
                    animate={{ scaleX: 0 }}
                    transition={{ duration: 1.5, ease: "linear" }}
                    className="h-full bg-green-500 origin-left rounded-full"
                  />
                </div>
              </div>
            </div>
          </div>
          <div className="flex border-t border-gray-200">
            <button
              onClick={() => toast.dismiss(t.id)}
              className="w-full py-2 text-sm font-medium text-yellow-600 hover:text-yellow-500 focus:outline-none"
            >
              Bağla
            </button>
          </div>
        </motion.div>
      );
    },
    {
      position: "top-center",
      // burada duration işləmir, çünki custom toast-dır
    }
  );
};

export const showErrorToast = (message, retryAction) => {
  toast.custom(
    (t) => (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, x: 20 }}
        className="max-w-md w-full bg-white shadow-lg rounded-lg pointer-events-auto flex ring-1 ring-red-500 ring-opacity-50"
      >
        <div className="flex-1 w-0 p-4">
          <div className="flex items-start">
            <div className="flex-shrink-0 pt-0.5 text-red-500">
              <FiAlertCircle className="text-xl" />
            </div>
            <div className="ml-3 flex-1">
              <p className="text-sm font-medium text-gray-900">
                Xəta baş verdi
              </p>
              <p className="mt-1 text-sm text-gray-500">{message}</p>
            </div>
          </div>
        </div>
        <div className="flex border-l border-gray-200">
          <button
            onClick={() => {
              toast.dismiss(t.id);
              retryAction && retryAction();
            }}
            className="w-full border border-transparent rounded-none rounded-r-lg p-4 flex items-center justify-center text-sm font-medium text-yellow-600 hover:text-yellow-500 focus:outline-none"
          >
            <FiRefreshCw className="mr-1" /> Yenidən cəhd et
          </button>
        </div>
      </motion.div>
    ),
    {
      duration: 5000,
      position: "top-center",
    }
  );
};
