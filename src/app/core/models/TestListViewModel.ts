import { TestRun } from "./TestRunModel";

export interface TestListViewModel {
    per_page?: number;
    total_rows?: number;
    results?: TestRun []
  }