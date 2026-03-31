export interface GenerateLegalPagesOptions {
  outputDir: string;
  overwrite?: boolean;
}

export interface GenerateLegalPagesResult {
  created: string[];
  overwritten: string[];
  skipped: string[];
  errors: Array<{ fileName: string; error: string }>;
  summary: { total: number; processed: number; succeeded: number; failed: number };
}
