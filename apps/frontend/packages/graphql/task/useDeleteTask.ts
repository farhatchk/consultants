import { gql, useMutation } from "@apollo/client";
import { Task } from "@generatedTypes";
import { GET_TASKS } from "./useGetTasks";

const DELETE_TASK = gql`
  mutation Mutation($id: String!) {
    deleteTask(id: $id) {
      id
      title
      description
      status
      startDate
      dueDate
      estimatedTime
      importance
      progress
      files
      links
      missionId
      mission {
        id
        title
      }
      creatorId
      creator {
        id
        firstname
        lastname
        email
        picture
        role
      }
      clientId
      client {
        id
        firstname
        lastname
        email
        picture
        role
      }
      assignedUsers {
        id
        firstname
        lastname
        email
        picture
        role
      }
      subtasks {
        id
        title
        description
        completed
        createdAt
        updatedAt
      }
      createdAt
      updatedAt
    }
  }
`;

interface DeleteTaskMutationResult {
  deleteTask: Task;
}

interface DeleteTaskMutationVariables {
  id: string;
}

export const useDeleteTask = () => {
  const [deleteTask, { loading, error }] = useMutation<
    DeleteTaskMutationResult,
    DeleteTaskMutationVariables
  >(DELETE_TASK, {
    refetchQueries: [GET_TASKS],
  });

  return { deleteTask, loading, error };
};
