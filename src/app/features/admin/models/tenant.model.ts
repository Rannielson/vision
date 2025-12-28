export interface Address {
    cep: string;
    logradouro: string;
    numero: string;
    bairro: string;
    cidade: string;
    uf: string;
}

export interface Representative {
    name: string;
    cpf: string;
    rg: string;
    address?: Address;
}

export interface Tenant {
    id?: string;
    name: string; // Razão Social
    fantasyName: string; // Nome Fantasia
    document: string; // CNPJ
    subdomain?: string;
    address?: Address;
    representative?: Representative;
    ataDocumentUrl?: string;
    statuteDocumentUrl?: string;
    status: 'ACTIVE' | 'SUSPENDED' | 'TRIAL' | 'CANCELLED';
    createdAt?: string;
    updatedAt?: string;
}
