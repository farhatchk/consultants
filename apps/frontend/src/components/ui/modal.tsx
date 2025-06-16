"use client";

import { Loader2, X } from "lucide-react";
import * as Dialog from "@radix-ui/react-dialog";
import { Button } from "@/components/ui/button";
import {
  FieldValues,
  FormProvider,
  useForm,
  UseFormProps,
} from "react-hook-form";
import { twMerge } from "tailwind-merge";
import { useEffect } from "react";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
  title: string;
  isForm?: boolean;
  isSlider?: boolean;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  onSubmit: (data: any) => void;
  className?: string;
  formProps?: UseFormProps;
  loading?: boolean;
  closeOnSubmit?: boolean;
  preserveForm?: boolean;
}

export function Modal({
  isOpen,
  onClose,
  isSlider = false,
  onSubmit,
  title,
  isForm = false,
  children,
  className,
  formProps = {},
  loading = false,
  closeOnSubmit = false,
  preserveForm = false,
}: ModalProps) {
  const methods = useForm({ ...formProps });

  useEffect(() => {
    if (!preserveForm || Object.keys(formProps.defaultValues || {}).length) {
      methods.reset(formProps.defaultValues ?? {}); // Reset when switching clients or when preserveForm is false
    }
  }, [formProps.defaultValues, preserveForm, methods]);

  const handleForm = async (data: FieldValues) => {
    try {
      await onSubmit(data);
      if (closeOnSubmit) {
        onClose();
      }
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <FormProvider {...methods}>
      <Dialog.Root open={isOpen} onOpenChange={onClose}>
        <Dialog.Portal>
          {/* Overlay */}
          <Dialog.Overlay className="fixed inset-0 bg-black/50 transition-opacity duration-300 data-[state=open]:opacity-100 data-[state=closed]:opacity-0 z-50" />
          {/* Content */}
          <Dialog.Content
            className={twMerge(
              "fixed bg-white h-full max-h-full flex flex-col py-6 transition-transform duration-300 ease-in-out z-50",
              isSlider
                ? "top-0 right-0 w-96 translate-x-full data-[state=open]:translate-x-0 data-[state=closed]:translate-x-full"
                : "top-1/2 left-1/2 max-w-md w-full -translate-x-1/2 -translate-y-1/2 rounded-lg pb-0",
              className,
              "max-w-full max-h-[100vh]"
            )}
          >
            <div className="flex justify-between items-center mb-4 px-6 bg-white">
              <Dialog.Title className="text-lg font-semibold">
                {title}
              </Dialog.Title>
              <Dialog.Close asChild>
                <button
                  className="w-8 h-8 flex items-center justify-center rounded-full ring-1 ring-black hover:bg-gray-100 focus:outline-none focus:ring-1 focus:ring-black"
                  aria-label="Close"
                >
                  <X size={16} />
                </button>
              </Dialog.Close>
            </div>
            {isForm ? (
              <form
                onSubmit={methods.handleSubmit(handleForm)}
                className="flex flex-col items-between justify-center"
                style={{ height: "calc(100% - 3rem)" }}
                noValidate
              >
                <div className="flex-1 overflow-y-auto mb-3 px-6">
                  {children}
                </div>
                <div className="flex flex-row items-center justify-end border-t px-6 pt-3">
                  <Button
                    type="reset"
                    className="bg-white ring-1 ring-black text-black hover:bg-gray-100"
                    onClick={onClose}
                  >
                    Annuler
                  </Button>
                  <Button
                    type="submit"
                    className="bg-gray-900 ring-1 ring-gray-900 text-white font-semiBold ml-3 hover:bg-black disabled:opacity-1"
                    disabled={loading}
                  >
                    {loading ? (
                      <Loader2 className="animate-spin" />
                    ) : (
                      "Sauvegarder"
                    )}
                  </Button>
                </div>
              </form>
            ) : (
              <div className="flex-1 h-full">{children}</div>
            )}
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </FormProvider>
  );
}
