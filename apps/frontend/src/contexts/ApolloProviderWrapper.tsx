"use client";

import React from "react";
import {
  ApolloProvider,
  InMemoryCache,
  ApolloClient,
  concat,
  split,
} from "@apollo/client";
import { setContext } from "@apollo/client/link/context";
import { GraphQLWsLink } from "@apollo/client/link/subscriptions";
import { getMainDefinition } from "@apollo/client/utilities";
import createUploadLink from "apollo-upload-client/createUploadLink.mjs";
import { createClient } from "graphql-ws";

// Get the API URL from environment variables
const apiUrl =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/graphql";

// Create WebSocket link
const wsLink =
  typeof window !== "undefined"
    ? new GraphQLWsLink(
        createClient({
          url: apiUrl.replace("http", "ws"),
          connectionParams: () => {
            const token = localStorage.getItem("token");
            console.log("WebSocket connectionParams token value:", token);
            return {
              authorization: token ? `Bearer ${token}` : "",
            };
          },
        })
      )
    : null;

const uploadLink = createUploadLink({
  uri: apiUrl,
  credentials: "include",
});

const authLink = setContext((_, { headers }) => {
  let token = null;
  if (typeof window !== "undefined") {
    token = localStorage.getItem("token");
  }

  return {
    headers: {
      ...headers,
      Authorization: token ? `Bearer ${token}` : "",
    },
  };
});

// Split links based on operation type
const splitLink =
  typeof window !== "undefined" && wsLink
    ? split(
        ({ query }) => {
          const definition = getMainDefinition(query);
          return (
            definition.kind === "OperationDefinition" &&
            definition.operation === "subscription"
          );
        },
        wsLink,
        concat(authLink, uploadLink)
      )
    : concat(authLink, uploadLink);

const client = new ApolloClient({
  link: splitLink,
  cache: new InMemoryCache(),
  defaultOptions: {
    watchQuery: {
      fetchPolicy: "network-only",
    },
    query: {
      fetchPolicy: "network-only",
    },
  },
});

const ApolloProviderWrapper: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  return <ApolloProvider client={client}>{children}</ApolloProvider>;
};

export default ApolloProviderWrapper;
