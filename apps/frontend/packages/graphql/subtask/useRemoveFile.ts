import { gql, useMutation } from "@apollo/client";
import { Subtask } from "@generatedTypes";
import { GET_TASKS } from "../task/useGetTasks";
import { FILTER_TASKS } from "../task/useFilterTasks";

const REMOVE_FILE = gql`
  mutation Mutation($fileUrl: String!, $subtaskId: String!) {
    removeSubtaskFiles(fileUrl: $fileUrl, subtaskId: $subtaskId) {
      id
    }
  }
`;

interface RemoveFileMutationResult {
  removeSubtaskFiles: Subtask;
}

interface RemoveFileMutationResultVariables {
  fileUrl: string;
  subtaskId: string;
}

export const useRemoveFile = () => {
  const [removeFile, { loading, error }] = useMutation<
    RemoveFileMutationResult,
    RemoveFileMutationResultVariables
  >(REMOVE_FILE, {
    refetchQueries: [GET_TASKS, FILTER_TASKS],
  });

  return { removeFile, loading, error };
};
