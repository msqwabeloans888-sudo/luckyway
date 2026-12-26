import { requireUser } from "@/lib/auth";

/** Short-lived link to a private file. Storage policies decide who may create it. */
export async function signedDocumentUrl(bucket: "company-registration" | "certifications" | "insurance-records" | "tender-documents", path: string) {
  const { supabase } = await requireUser();
  const { data, error } = await supabase.storage.from(bucket).createSignedUrl(path, 60);
  return error ? null : data.signedUrl;
}
