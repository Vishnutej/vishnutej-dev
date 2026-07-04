import type { CertificateGroup } from "@/lib/types";
import { certificatesSchema, parseContent } from "@/lib/schemas";
import raw from "@content/certificates.json";

// Edit your certificates in content/certificates.json — validated at build time.
export const certificateGroups: CertificateGroup[] = parseContent(
  certificatesSchema,
  raw,
  "certificates.json"
);
