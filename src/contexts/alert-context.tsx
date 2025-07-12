import React, {
  createContext,
  useContext,
  useState,
  type ReactNode,
  useCallback,
} from "react";
import Alert from "../components/shared/alert";

type AlertType = "success" | "error" | "warning";

interface AlertContextValue {
  show: (content: React.ReactNode, type?: AlertType) => void;
}

const AlertContext = createContext<AlertContextValue | null>(null);

export function useAlert() {
  const ctx = useContext(AlertContext);
  if (!ctx) throw new Error("useAlert must be used within AlertProvider");
  return ctx;
}

export function AlertProvider({ children }: { children: ReactNode }) {
  const [alert, setAlert] = useState<{
    type: AlertType;
    content: React.ReactNode;
  } | null>(null);

  const show = useCallback(
    (content: React.ReactNode, type: AlertType = "success") => {
      setAlert({ content, type });
    },
    []
  );

  const handleClose = useCallback(() => {
    setAlert(null);
  }, []);

  return (
    <AlertContext.Provider value={{ show }}>
      {children}
      {alert && (
        <Alert
          key={String(alert.content) + alert.type}
          type={alert.type}
          content={alert.content}
          onClose={handleClose}
        />
      )}
    </AlertContext.Provider>
  );
}
