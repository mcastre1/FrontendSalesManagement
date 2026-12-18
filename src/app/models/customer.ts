export interface Customer {
    id: number;
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
}

// Used for creating or updating a customer since the backend doesnt require the id in this case.
export type CustomerPayload = Omit<Customer, 'id'>;