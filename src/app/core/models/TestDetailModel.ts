export interface TestDetail {
  test_id?: number;
  fixture_name?: string;
  current_run?: TestRunStatus;
  next_run?: TestRunStatus;
  this_run?: TestRunStatus;
  test_run_name?: string;
  test_run_status?: string;
}
export interface TestRunStatus {
  user?: string;
  percentage?: number;
  total_tests?: number;
  completed_tests?: number;
  estimated_time?: number;
}
