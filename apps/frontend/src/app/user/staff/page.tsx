"use client";

import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DataTable } from "@/components/ui/table";
import { Modal } from "@/components/ui/modal";
import { useEffect, useState } from "react";
import StaffForm from "./StaffForm";
import Columns from "./Columns";
import { Row } from "@tanstack/react-table";
import { Staff, CreateStaffInput, UserType, Role } from "@generatedTypes";
import { MenuElement } from "@/components/ui/dropdown";
import { useGetMyStaff } from "@consultant/operations/staff/useGetMyStaff";
import { useCreateStaff } from "@consultant/operations/staff/useCreateStaff";
import { useUpdateStaff } from "@consultant/operations/staff/useUpdateStaff";
import { useRouter } from "next/navigation";

interface formInput extends CreateStaffInput {
  __typename?: string;
  id?: string;
  manager?: UserType;
  role?: Role;
  user?: {
    id?: string;
  };
}

export default function Page() {
  const { staff, loading } = useGetMyStaff();
  const [staffList, setStaffList] = useState<Staff[]>([]);
  const [isEditMode, setIsEditMode] = useState(false);
  const [currentStaff, setCurrentStaff] = useState<Staff | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { createStaff, loading: ceateLoading } = useCreateStaff();
  const { updateStaff, loading: updateLoading } = useUpdateStaff();
  const router = useRouter();

  useEffect(() => {
    if (staff) {
      setStaffList(staff);
    }
  }, [staff]);

  const handleRowClick = (e: Row<Staff>) => {
    router.push(`staff/${e.original.id}`);
  };

  const menuElements = (row: Row<Staff>): MenuElement[] => [
    {
      title: "Edit",
      onClick: () => handleEdit(row.original),
    },
    {
      title: !row.original.isEnabled ? "activer" : "Desactiver",
      onClick: () => handleStatus(row),
    },
  ];

  const handleEdit = async (editableStaff: Staff) => {
    await setCurrentStaff(editableStaff);
    setIsEditMode(true);
    setIsModalOpen(true);
  };

  const handleStatus = (row: Row<Staff>) => {
    const staff = row.original;
    const updatedStaff: Staff = {
      ...staff,
      isEnabled: !staff.isEnabled,
    };
    setStaffList((prev: Staff[]) => {
      const index = prev.findIndex((s) => s === staff);
      return [...prev.slice(0, index), updatedStaff, ...prev.slice(index + 1)];
    });
  };
  const handleSubmit = (event: formInput) => {
    const { id, user, role, manager, __typename, ...rest } = event;
    if (isEditMode) {
      updateStaff({
        variables: {
          id: currentStaff?.id as string,
          input: {
            ...rest,
            managerId: manager && manager?.id,
          },
        },
      })
        .then((response) => {
          const updatedStaff = response?.data?.updateStaff;
          if (updatedStaff) {
            setStaffList((prev) =>
              prev.map((c) => (c.id === updatedStaff.id ? updatedStaff : c))
            );
            setError(null);
            setIsModalOpen(false);
            setCurrentStaff(null);
            setIsEditMode(false);
          }
        })
        .catch((err) => {
          setError(err.message);
        });
    } else {
      createStaff({
        variables: {
          createStaff: {
            ...rest,
            managerId: manager && manager?.id,
          },
        },
      })
        .then((response) => {
          const newStaff = response?.data?.createStaff;
          if (newStaff) {
            setStaffList((prev) => [...prev, newStaff as Staff]);
            setError(null);
            setIsModalOpen(false);
            setCurrentStaff(null);
            setIsEditMode(false);
          }
        })
        .catch((err) => {
          setError(err.message);
        });
    }
  };
  const columns = Columns({
    menuElements: menuElements,
  });

  const formProps = {
    defaultValues: {
      firstname: currentStaff?.user?.firstname || "",
      lastname: currentStaff?.user?.lastname || "",
      email: currentStaff?.user?.email || "",
      gender: currentStaff?.gender || "",
      phone: currentStaff?.phone || "",
      phonePro: currentStaff?.phonePro || "",
      address: currentStaff?.address || "",
      postalCode: currentStaff?.postalCode || "",
      ville: currentStaff?.ville || "",
      country: currentStaff?.country || "",
      departement: currentStaff?.departement || "",
      manager: currentStaff?.manager || null,
      role: currentStaff?.role || null,
      fax: currentStaff?.fax || "",
      title: currentStaff?.title || "",
    },
  };

  return (
    <div className="px-4 pt-6">
      <div className="flex justify-between items-center mb-4 box-border">
        <h2 className="text-2xl font-bold">Collaborateurs</h2>
        <Button onClick={() => setIsModalOpen(true)}>
          <Plus className="mr-2 h-4 w-4" />
          Ajouter du collaborateur
        </Button>
      </div>
      <DataTable
        columns={columns}
        data={staffList}
        onRowClick={handleRowClick}
      />
      <Modal
        title={
          isEditMode ? "Modifier le collaborateur" : "Ajouter du collaborateur"
        }
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setCurrentStaff(null);
          setIsEditMode(false);
          setError(null);
        }}
        formProps={formProps}
        loading={loading || updateLoading}
        isSlider
        isForm
        closeOnSubmit
        onSubmit={handleSubmit}
        className="w-[700px]"
      >
        <StaffForm
          staff={staffList.filter((s) => s.id != currentStaff?.id)}
          error={error}
        />
      </Modal>
    </div>
  );
}
