import { gql, useQuery } from "@apollo/client";
import { MonthlyDeclarationType, Staff } from "@generatedTypes";

const GET_MONTHLY_DECLARATION = gql`
  query Query {
    monthlyDeclarations {
      id
      invoiceRows {
        advance
        amount
        amountBeforeTax
        attRs
        authorizationDate
        authorizationNumber
        bcUsed
        client
        clientCode
        collectionDate
        currency
        date
        exchangeRate
        expenseReimbursement
        id
        invoiceNumber
        month
        netAmount
        observations
        regulationNature
        regulationRef
        request
        rs
        stamp
        total
        totalAmount
        vat
        vatRate
      }
      status
      updatedAt
      userId
    }
  }
`;

interface GetMonthlyDeclaration {
  monthlyDeclarations: MonthlyDeclarationType[];
}

const useGetMyMonthlyDeclaration = () => {
  const { data, loading, error, refetch } = useQuery<GetMonthlyDeclaration>(
    GET_MONTHLY_DECLARATION
  );

  return {
    monthlyDeclarations: data?.monthlyDeclarations,
    loading,
    error,
    refetch,
  };
};

export { GET_MONTHLY_DECLARATION, useGetMyMonthlyDeclaration };
