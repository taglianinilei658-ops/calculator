
export interface CargoItem {
  id: string;
  length: number;
  width: number;
  height: number;
  quantity: number;
}

export interface CalculationResult {
  rowVolumes: number[]; // in m3
  totalVolume: number; // in m3
  totalQuantity: number;
}

export interface AIAnalysis {
  summary: string;
  suggestions: string[];
  estimatedContainerType: string;
}
