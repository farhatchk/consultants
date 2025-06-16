"use client";

import { useRef, useEffect, useState, useMemo, useCallback } from "react";
import { Input } from "@/components/ui/input";
import { X } from "lucide-react";
import { Avatar } from "./avatar";
import { UserType } from "@generatedTypes";
import { useAuth } from "@/contexts/AuthContext";
import { Badge } from "./badge";
import { FieldError } from "react-hook-form";
import { twMerge } from "tailwind-merge";

interface AutoCompleteInputProps {
  users: UserType[];
  value: UserType[] | UserType | null;
  onChange: (value: UserType[] | UserType | null) => void;
  multiSelect?: boolean;
  placeholder?: string;
  error?: FieldError | boolean | undefined;
}

export function AutoCompleteInput({
  users,
  value,
  onChange,
  multiSelect = true,
  placeholder,
  error,
}: AutoCompleteInputProps) {
  const { user: currentUser } = useAuth();
  const [inputValue, setInputValue] = useState("");
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const justSelectedRef = useRef(false); // New ref to control immediate dropdown reopen

  const selectedUsers = useMemo(
    () =>
      multiSelect
        ? (value as UserType[]) || []
        : (value && [value as UserType]) || [],
    [value, multiSelect]
  );

  const selectedUserIds = useMemo(
    () => new Set(selectedUsers.map((user) => user.id)),
    [selectedUsers]
  );

  const filteredUsers = useMemo(() => {
    if (!users?.length) return [];

    if (!inputValue.trim()) {
      return users.filter((user) => !selectedUserIds.has(user.id)).slice(0, 5);
    }

    const searchTerm = inputValue.toLowerCase().trim();
    return users
      .filter(
        (user) =>
          !selectedUserIds.has(user.id) &&
          `${user.firstname} ${user.lastname}`
            .toLowerCase()
            .includes(searchTerm)
      )
      .slice(0, 5);
  }, [inputValue, users, selectedUserIds]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value);

    // Prevent reopening dropdown immediately after single select
    if (justSelectedRef.current) {
      justSelectedRef.current = false;
      return;
    }

    setIsDropdownOpen(true);
  };

  const handleRemoveUser = useCallback(
    (userId: string) => {
      if (multiSelect) {
        onChange(
          (selectedUsers as UserType[]).filter((user) => user.id !== userId)
        );
      } else {
        onChange(null);
      }
    },
    [multiSelect, onChange, selectedUsers]
  );

  const handleSelectUser = useCallback(
    (user: UserType) => {
      const isAlreadySelected = selectedUsers.some(
        (selectedUser) => selectedUser.id === user.id
      );

      if (isAlreadySelected) {
        handleRemoveUser(user.id);
      } else {
        if (multiSelect) {
          onChange([...(selectedUsers as UserType[]), user]);
        } else {
          onChange(user);
        }
      }

      setInputValue("");

      if (!multiSelect) {
        setIsDropdownOpen(false);
        justSelectedRef.current = true;
      }

      inputRef.current?.focus();
    },
    [multiSelect, onChange, selectedUsers, handleRemoveUser]
  );

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div className="relative flex-1">
      <div
        className={twMerge(
          "flex flex-wrap flex-row items-center gap-2 min-h-9 flex-1 rounded-md border border-input bg-background px-3 py-1",
          error
            ? "border border-red-500 focus:border-red-600"
            : "border border-gray-300 focus:border-black focus:border-2"
        )}
      >
        {selectedUsers.map((user) => (
          <div
            key={user.id}
            className="flex items-center gap-1 px-2 py-1 text-sm bg-white border-[1px] h-7 border-gray-300 rounded-full"
          >
            <Avatar
              className="w-5 h-5"
              src={user.picture}
              firstName={user.firstname}
              lastName={user.lastname}
              textClassName="text-xs"
            />
            <span>
              {user.firstname} {user.lastname}
            </span>
            <button
              onClick={() => handleRemoveUser(user.id)}
              className="text-gray-500 hover:text-gray-700"
            >
              <X size={14} />
            </button>
          </div>
        ))}
        <Input
          ref={inputRef}
          type="text"
          value={inputValue}
          onChange={handleInputChange}
          onClick={() => setIsDropdownOpen(true)}
          placeholder={
            (!selectedUsers || selectedUsers.length === 0) && placeholder
              ? placeholder
              : ""
          }
          className={twMerge(
            "flex-1 border-none shadow-none focus-visible:ring-0 m-0 p-0 h-full"
          )}
        />
      </div>
      {isDropdownOpen && (
        <div
          ref={dropdownRef}
          className="absolute z-10 w-full mt-1 bg-white border rounded-md shadow-lg"
        >
          <div className="max-h-[200px] overflow-y-auto">
            {filteredUsers.length > 0 ? (
              filteredUsers.map((user) => (
                <div
                  key={user.id}
                  onClick={() => handleSelectUser(user)}
                  className="flex items-center gap-2 p-2 hover:bg-gray-100 cursor-pointer"
                >
                  <Avatar
                    className="w-6 h-6"
                    src={user.picture}
                    firstName={user.firstname}
                    lastName={user.lastname}
                    textClassName="text-xs"
                  />
                  <span>
                    {user.firstname} {user.lastname}
                  </span>
                  {currentUser?.sub === user.id && (
                    <Badge
                      variant="outline"
                      className="
                      bg-blue-50 text-blue-700 border-blue-200
                      "
                    >
                      moi
                    </Badge>
                  )}
                </div>
              ))
            ) : (
              <div className="p-2 text-gray-500 text-center">
                No users found
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
