export interface Address {
    zipCode: string;
    street: string;
    number: string;
    complement?: string;
    neighborhood: string;
    city: string;
    state: string;
    reference?: string;
}

export interface Person {
    name: string;
    document: string; // CPF or CNPJ
    email: string;
    phone: string;
    birthDate?: Date;
    address?: Address;
}

export interface Driver extends Person {
    licenseNumber: string; // CNH
    licenseCategory: string;
    isInsured: boolean; // If true, data is copied from Insured
}
