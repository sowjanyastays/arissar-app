/**
 * Type definitions for registration forms
 */

export type AccountType = 'SIB' | 'NGO' | 'CSR';

export interface CommonRegistrationFields {
  userName: string;
  name: string;
  email: string;
  phoneNumber: string;
  address: string;
  accountType: AccountType;
  password: string;
}

export interface NGORegistrationFields {
  yearsOfOperation: number;
  areaOfWork: string;
  projectsCompleted: number;
  typeOfProject: string;
  typeOfBeneficiary: string;
  numberOfEmployees: number;
  projectLocation: string;
  typeOfOrientation: string;
  organizationType: string;
  projectsInProgress: number;
  registrationNumber: string;
  registrationCertificate: File | null;
  panDocument: File | null;
  addressProof: File | null;
  itrDocument: File | null;
  memorandumOfAssociation: File | null;
  certificate80G: File | null;
  registrationDocNumber: string;
  panNumber: string;
  completedProjectsLastFY: number;
  currentlyRunningProjects: number;
  beneficiaryOrganizationType: string;
  projectsExplanation: string;
  missionStatement: string;
}

export interface CSRMember {
  name: string;
  position: string;
}

export interface CSRRegistrationFields {
  compliances: string;
  csrPolicyDocument: File | null;
  csrMembers: {
    head: string;
    directors: [string, string];
    boardMembers: [string, string, string];
    committeeMembers: [string, string, string];
  };
  lastFYReport: File | null;
  lastFYCSRReport: File | null;
  totalFundsAllocated: number;
  fundsSpent: number;
  unspentFunds: number;
  fundsTransferredToSpecialAccount: number;
  partnerType: string;
  costEstimateOfProject: number;
  tenureOfProject: string;
  fundsReceived: number;
  overheads: number;
  financialSummaryLastQuarter: string;
  costPerBeneficiary: number;
  costPerUnitOfDelivery: number;
  itReturnsDocument: File | null;
}

export interface SIBRegistrationFields {
  age: number;
  gender: 'Male' | 'Female' | 'Other' | 'Prefer not to say';
  qualification: string;
  typeOfBenefit: string;
  placeOfBenefit: string;
  daysOfBenefit: number;
  resultOfBenefit: string;
  lifeImpact: string;
  stillNeedBenefit: boolean;
  benefitDurationNeeded: string;
  deliverySatisfactory: boolean;
  knowsSponsor: boolean;
  sponsorName: string;
  suggestions: string;
  agencyRating: number;
  coordinatorRating: number;
  projectRating: number;
  socialImprovementRating: number;
  skillImprovementRating: number;
  resourceImprovementRating: number;
  accessImprovementRating: number;
}

export type CompleteRegistration = CommonRegistrationFields &
  (NGORegistrationFields | CSRRegistrationFields | SIBRegistrationFields);

export interface ValidationError {
  field: string;
  message: string;
}
