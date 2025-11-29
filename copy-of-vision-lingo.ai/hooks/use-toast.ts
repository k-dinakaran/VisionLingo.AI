import { useState, useCallback } from 'react';

type ToastProps = {
  title?: string;
  description?: string;
  variant?: 'default' | 'destructive';
};

export const useToast = () => {
  const [toasts, setToasts] = useState<ToastProps[]>([]);

  const toast = useCallback(({ title, description, variant = 'default' }: ToastProps) => {
    const newToast = { title, description, variant };
    console.log("Toast:", title, description); 
    // In a real app we would render a Toaster component, but for now console log or simple alert is fine 
    // or just minimal interaction as requested.
    // For this demo, a simple alert for "Message Sent" works to prove interactivity if complex overlay isn't built.
    if(title === "Message Sent!") {
        alert(`${title}\n${description}`);
    } else if (variant === 'destructive') {
        alert(`Error: ${title}\n${description}`);
    }
  }, []);

  return { toast, toasts };
};