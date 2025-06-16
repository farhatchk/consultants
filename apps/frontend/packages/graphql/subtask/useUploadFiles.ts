import { gql, useMutation } from "@apollo/client";
import { Task, CreateTaskInput, Subtask } from "@generatedTypes";
import { GET_TASKS } from "../task/useGetTasks";
import { FILTER_TASKS } from "../task/useFilterTasks";

const UPLOAD_FILES = gql`
  mutation Mutation($files: [Upload!]!, $subtaskId: String!) {
    uploadSubtaskFiles(files: $files, subtaskId: $subtaskId) {
      id
    }
  }
`;

interface UploadFilesMutationResult {
  uploadSubtaskFiles: Subtask;
}

interface UploadFilesMutationVariables {
  files: File[];
  subtaskId: string;
}

export const useUploadFiles = () => {
  const [uploadFiles, { loading, error }] = useMutation<
    UploadFilesMutationResult,
    UploadFilesMutationVariables
  >(UPLOAD_FILES, {
    refetchQueries: [GET_TASKS, FILTER_TASKS],
  });

  return { uploadFiles, loading, error };
};
