import type { ClinicalTheme } from "@/lib/clinical-theme";
import { supabase } from "@/lib/supabase";

export type ClinicalSubjectSummary = {
  id: string;
  name: string;
  slug: string;
  semester: number;
  creditHours: number;
  theme: ClinicalTheme;
};

async function getSemesterIdsByNumbers(semesterNumbers: number[]): Promise<string[]> {
  const { data, error } = await supabase
    .from("semesters")
    .select("id")
    .in("semester_number", semesterNumbers);

  if (error) {
    throw new Error(error.message);
  }

  return (data ?? []).map((semester: any) => String(semester.id));
}

export async function getClinicalSubjects(): Promise<ClinicalSubjectSummary[]> {
  const semesterIds = await getSemesterIdsByNumbers([7, 8, 9, 10, 11, 12]);
 
  console.log("Semester IDs:", semesterIds);
  
  const { data, error } = await supabase
    .from("curriculum_subjects")
    .select(`
      id,
      name,
      slug, 
      credit_hours,
      display_order,
      semesters (semester_number)
    `)
    .eq("is_active", true)
    .in("semester_id", semesterIds)
    .order("display_order", { ascending: true });

  if (error) {
    throw new Error(error.message);
  }
    console.table(
    data?.map((subject: any) => ({
    name: subject.name,
    slug: subject.slug,
  }))
); 
  return (data ?? []).map((subject: any) => ({
    id: String(subject.slug ?? subject.id ?? ""),
    name: String(subject.name ?? ""),
    slug: String(subject.slug ?? subject.id ?? ""),
    semester: Number(subject.semesters?.semester_number ?? 0),
    creditHours: Number(subject.credit_hours ?? 0),
    theme:
  subject.slug === "internal-medicine"
    ? "medicine"
    : subject.slug === "radiology-and-medical-imaging"
    ? "radiology"
    : subject.slug === "dermatology"
    ? "dermatology"
    : subject.slug === "family-medicine"
    ? "family"
    : subject.slug === "pediatrics"
    ? "pediatrics"
    : subject.slug === "psychiatry"
    ? "psychiatry"
    : subject.slug === "surgery"
    ? "surgery"
    : subject.slug === "orthopedics"
    ? "orthopedics"
    : subject.slug === "otorhinolaryngology"
    ? "ent"
    : subject.slug === "ophthalmology"
    ? "ophthalmology"
    : subject.slug === "anaesthesia"
    ? "anesthesia"
    : subject.slug === "obstetrics-and-gynecology"
    ? "obgyn"
    : subject.slug === "emergency-medicine"
    ? "emergency"
    : subject.slug === "oncology"
    ? "oncology"
    : subject.slug === "forensic-medicine"
    ? "forensic"
    : "medicine",
  }));
}

export async function getSubjectBySlug(slug: string) {
  const { data, error } = await supabase
    .from("curriculum_subjects")
    .select("*")
    .eq("slug", slug)
    .eq("is_active", true)
    .maybeSingle();

  if (error) {
    throw new Error(error.message);
  }

  return data;
}

export async function getSubjectResources(subjectId: string) {
  const { data, error } = await supabase
    .from("resource_subject_links")
    .select(`
      display_order,
      resources (
        id,
        title,
        description,
        resource_type,
        status,
        pdf_url,
       external_url
      )
    `)
    .eq("curriculum_subject_id", subjectId)
    .order("display_order", { ascending: true });

  if (error) {
    throw new Error(error.message);
  }

  return (data ?? [])
  .map((item: any) => item.resources)
  .flat()
  .filter(
    (resource: any) => resource && resource.status === "published"
  )
  .map((resource: any) => ({
    id: resource.id,
    title: resource.title,
    subtitle: resource.description ?? "",
    type: resource.resource_type,
    pdfUrl: resource.pdf_url ?? "",
    externalUrl: resource.external_url ?? "",
  }));
}

export async function getSubjectPageData(slug: string) {
  const subject = await getSubjectBySlug(slug);

  if (!subject) {
    return null;
  }

  const resources = await getSubjectResources(subject.id);

  return {
    subject,
    resources,
  };
}
export async function getResourceById(id: string) {
  const { data, error } = await supabase
    .from("resources")
    .select(`
      id,
      title,
      description,
      resource_type,
      pdf_url
    `)
    .eq("id", id)
    .maybeSingle();

  if (error) {
    throw new Error(error.message);
  }

  return data;
}