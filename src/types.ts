export interface EvidenceType {
  id: string;
  title: string;
  description: string;
  videoUrl: string;
  protocols: {
    collection: string[];
    preservation: string[];
    risks: string[];
  };
}

export interface ForensicDomain {
  id: string;
  title: string;
  description: string;
  icon: string;
  highlighted?: boolean;
  evidenceTypes: EvidenceType[];
}
