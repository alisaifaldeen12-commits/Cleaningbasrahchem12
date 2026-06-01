export interface FormulaItem {
  name: string;
  amount: string;
}

export interface Formula {
  title: string;
  items: FormulaItem[];
  instructions?: string;
}

export interface RatioItem {
  name: string;
  chemical: string;
  ratio: string;
  notes: string;
}

export interface ChemicalName {
  trade: string;
  chemical: string;
  icon: string;
}

export interface QuizQuestion {
  q: string;
  options: string[];
  correct: number;
  explanation: string;
}

export interface SafetyRule {
  title: string;
  body: string;
  level: "danger" | "warn" | "info" | "success";
}

export interface StandardItem {
  title: string;
  body: string;
}

export interface OilDatabase {
  cold: string[];
  hot: string[];
  sticky: string[];
  dry: string[];
  nonDry: string[];
}
