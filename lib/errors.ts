const messages: Record<string, string> = {
  invalid_credentials: "The email address or password is not correct.",
  email_not_confirmed: "Please verify your email first. You can request a new link below.",
  user_already_exists: "An account with this email already exists. Sign in or reset your password.",
  weak_password: "Choose a stronger password with letters and numbers, at least 10 characters.",
  same_password: "Choose a password you have not used on this account.",
  otp_expired: "That link has expired or was already used. Please request a new one.",
  over_email_send_rate_limit: "Too many emails were requested. Wait a few minutes and try again.",
  over_request_rate_limit: "Too many attempts. Wait a few minutes and try again.",
  session_not_found: "Your session has expired. Please sign in again.",
};

export function friendly(error: { code?: string; name?: string; message?: string }) {
  if (error.name === "AuthRetryableFetchError" || error.message?.includes("fetch")) return "We could not reach the server. Check your connection and try again.";
  if (error.message?.includes("workspace_name_used")) return "You have already used that company name. Choose another.";
  if (error.code === "42501") return "You do not have permission to do that.";
  return messages[error.code ?? ""] ?? "Something went wrong. Please try again.";
}
