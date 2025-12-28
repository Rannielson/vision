import { ClaimType } from './claim-types.enum';
import { Person, Driver, Address } from './person.model';
import { Vehicle } from './vehicle.model';

export type ClaimStatus = 'OPEN' | 'TRIAGE' | 'ANALYSIS' | 'REGULATION' | 'SETTLEMENT' | 'CLOSED';

export interface Claim {
    id?: string;
    policyId: string; // ID da Apolice/Contrato
    createdAt: Date;
    updatedAt: Date;
    status: ClaimStatus;

    // Event Details
    type: ClaimType;
    dateOfOccurrence: Date;
    timeOfOccurrence: string;
    description: string; // Narrativa

    // Entities
    insured: Person;
    driver: Driver;
    vehicle: Vehicle;
    location: Address; // Local do evento

    // Additional Info
    policeReportPresent: boolean; // Tem BO?
    policeReportNumber?: string;

    // Internal
    subStatus?: string; // Etapa dentro do Workflow
    analystId?: string;
}
