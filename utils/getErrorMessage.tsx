export type ApplyResponse = {
  success: boolean;
  message?: string;
};

function getErrorMessage(error: unknown): string {
  // axios style
  const axiosMessage = (error as any)?.response?.data?.message;
  if (typeof axiosMessage === "string") return axiosMessage;

  if (error instanceof Error && error.message) return error.message;

  return "Something went wrong. Please try again.";
}