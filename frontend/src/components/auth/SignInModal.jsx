import { SignIn, useAuth } from "@clerk/clerk-react";
import React from "react";

const SignInModal = ({ isOpen, onClose, ...props }) => {
  const { getToken } = useAuth();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
      <button
        onClick={onClose}
        className="absolute right-4 top-4 text-white hover:text-slate-700 z-40"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-6 w-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M6 18L18 6M6 6l12 12"
          />
        </svg>
      </button>

      <SignIn
        {...props}
        appearance={{
          elements: {
            rootBox: "w-full",
            card: "shadow-none border-none w-full",
          },
        }}
        afterSignIn={async () => {
          try {
            const token = await getToken({ template: "default" }); // replace "default" with your JWT template name if needed
            if (token) {
              localStorage.setItem("token", token);
              console.log("JWT stored in localStorage:", token);
            } else {
              console.warn("No JWT returned from Clerk.");
            }
          } catch (err) {
            console.error("Error fetching JWT:", err);
          }
          onClose();
        }}
      />
    </div>
  );
};

export default SignInModal;
