// pi-async-bash keeps this RPC status set while jobs run or results await delivery.
// Its jobs die with the Pi process, so the session must remain loaded until it clears.
export function hasAsyncBashWork(
  statuses: ReadonlyArray<{ readonly key: string }> | undefined,
): boolean {
  return statuses?.some((status) => status.key === "async-bash") ?? false;
}
