import { twMerge } from "tailwind-merge";

export function cn(...inputs: string[]) {
  return twMerge(inputs);
}

export const taskImportanceColor = (importance: string) => {
  switch (importance) {
    case "high":
      return {
        border: "#Fd5959",
        text: "#Fd5959",
      };
    case "medium":
      return {
        border: "#ffa716",
        text: "#ffa716",
      };
    case "low":
      return {
        border: "#5ac53a",
        text: "#5ac53a",
      };
    default:
      return {
        border: "#5ac53a",
        text: "#5ac53a",
      };
  }
};
export const taskImportanceText = (importance: string) => {
  switch (importance) {
    case "high":
      return "Haute";
    case "medium":
      return "Moyenne";
    case "low":
      return "Basse";
    default:
      return "Basse";
  }
};

export function removeKeys<T>(obj: unknown, keysToRemove: string[]): T {
  if (Array.isArray(obj)) {
    return obj.map((item) => removeKeys(item, keysToRemove)) as T;
  } else if (obj !== null && typeof obj === "object") {
    const entries = Object.entries(obj)
      .filter(([key]) => !keysToRemove.includes(key))
      .map(([key, value]) => [key, removeKeys(value, keysToRemove)]);
    return Object.fromEntries(entries) as T;
  }

  return obj as T;
}

export const extractFileName = (url: string): string => {
  return url.substring(url.lastIndexOf("/") + 1);
};

export const getOneFile = (file: File | File[] | null): File | undefined => {
  if (!file) return undefined;

  if (file instanceof File) {
    return file;
  }
  return file[0] as File;
};

export const getFiles = (file: File | File[] | null): File[] => {
  if (!file) return [];

  if (file instanceof File) {
    return [file];
  }
  return file as File[];
};

export function downloadBase64Pdf(base64: string, filename: string) {
  const byteCharacters = atob(base64);
  const byteNumbers = Array.from(byteCharacters, (char) => char.charCodeAt(0));
  const byteArray = new Uint8Array(byteNumbers);
  const blob = new Blob([byteArray], { type: "application/pdf" });

  const blobUrl = URL.createObjectURL(blob);

  const link = document.createElement("a");
  link.href = blobUrl;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  // Revoke URL after usage
  URL.revokeObjectURL(blobUrl);
}
