"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { slugify } from "@/lib/db/format";

export type ActionState = {
  error?: string;
  success?: string;
};

async function requireUser() {
  const supabase = await createClient();
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error || !user) {
    throw new Error("Devi effettuare l'accesso.");
  }

  return { supabase, user };
}

export async function createClientRecord(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  try {
    const { supabase, user } = await requireUser();
    const name = String(formData.get("name") ?? "").trim();
    const city = String(formData.get("city") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const phone = String(formData.get("phone") ?? "").trim();
    const subtitle = String(formData.get("subtitle") ?? "").trim();

    if (!name) return { error: "Il nome del cliente è obbligatorio." };

    const slug = slugify(name);
    const { error } = await supabase.from("clients").insert({
      user_id: user.id,
      slug,
      name,
      city: city || null,
      email: email || null,
      phone: phone || null,
      subtitle: subtitle || null,
      client_since: String(new Date().getFullYear()),
    });

    if (error) return { error: "Impossibile creare il cliente. Riprova." };

    revalidatePath("/clienti");
    return { success: "Cliente creato." };
  } catch {
    return { error: "Sessione non valida." };
  }
}

export async function updateClientRecord(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  try {
    const { supabase, user } = await requireUser();
    const id = String(formData.get("id") ?? "");
    const name = String(formData.get("name") ?? "").trim();
    const city = String(formData.get("city") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const phone = String(formData.get("phone") ?? "").trim();
    const subtitle = String(formData.get("subtitle") ?? "").trim();
    const notes = String(formData.get("notes") ?? "").trim();

    if (!id || !name) return { error: "Dati cliente incompleti." };

    const { error } = await supabase
      .from("clients")
      .update({
        name,
        city: city || null,
        email: email || null,
        phone: phone || null,
        subtitle: subtitle || null,
        notes: notes || null,
        last_contact_at: new Date().toISOString(),
      })
      .eq("id", id)
      .eq("user_id", user.id);

    if (error) return { error: "Impossibile aggiornare il cliente." };

    revalidatePath("/clienti");
    revalidatePath(`/clienti/${slugify(name)}`);
    return { success: "Cliente aggiornato." };
  } catch {
    return { error: "Sessione non valida." };
  }
}

export async function createProjectRecord(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  try {
    const { supabase, user } = await requireUser();
    const name = String(formData.get("name") ?? "").trim();
    const clientId = String(formData.get("client_id") ?? "").trim() || null;
    const location = String(formData.get("location") ?? "").trim();
    const description = String(formData.get("description") ?? "").trim();

    if (!name) return { error: "Il nome del progetto è obbligatorio." };

    const slug = slugify(name);
    const { error } = await supabase.from("projects").insert({
      user_id: user.id,
      client_id: clientId,
      slug,
      name,
      location: location || null,
      description: description || null,
      status: "In corso",
      progress: 0,
    });

    if (error) return { error: "Impossibile creare il progetto." };

    revalidatePath("/progetti");
    revalidatePath("/workspace");
    return { success: "Progetto creato." };
  } catch {
    return { error: "Sessione non valida." };
  }
}

export async function createActivityRecord(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  try {
    const { supabase, user } = await requireUser();
    const title = String(formData.get("title") ?? "").trim();
    const projectName = String(formData.get("project_name") ?? "").trim();
    const dueDate = String(formData.get("due_date") ?? "").trim() || null;
    const priorityRaw = String(formData.get("priority") ?? "normal");
    const description = String(formData.get("description") ?? "").trim();
    const assignee = String(formData.get("assignee_name") ?? "").trim();

    if (!title) return { error: "Il titolo dell'attività è obbligatorio." };

    const priority = priorityRaw === "Alta" ? "high" : priorityRaw === "Bassa" ? "low" : "normal";

    const { error } = await supabase.from("activities").insert({
      user_id: user.id,
      title,
      project_name: projectName || null,
      due_date: dueDate,
      priority,
      description: description || null,
      assignee_name: assignee || null,
      status: "open",
    });

    if (error) return { error: "Impossibile creare l'attività." };

    revalidatePath("/attivita");
    revalidatePath("/workspace");
    return { success: "Attività creata." };
  } catch {
    return { error: "Sessione non valida." };
  }
}

export async function createDocumentRecord(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  try {
    const { supabase, user } = await requireUser();
    const name = String(formData.get("name") ?? "").trim();
    const fileType = String(formData.get("file_type") ?? "").trim();
    const projectName = String(formData.get("project_name") ?? "").trim();
    const version = String(formData.get("version") ?? "v1").trim();
    const author = String(formData.get("author_name") ?? "").trim();
    const fileSize = String(formData.get("file_size") ?? "").trim();

    if (!name) return { error: "Il nome del documento è obbligatorio." };

    let projectId: string | null = null;
    if (projectName) {
      const { data: project } = await supabase
        .from("projects")
        .select("id")
        .eq("name", projectName)
        .maybeSingle();
      projectId = project?.id ?? null;
    }

    const slug = slugify(name.replace(/\.[^.]+$/, ""));

    const { error } = await supabase.from("documents").insert({
      user_id: user.id,
      project_id: projectId,
      name,
      file_type: fileType || null,
      version: version || "v1",
      author_name: author || null,
      file_size: fileSize || null,
      slug,
      status: "draft",
      meta: "Caricato ora",
    });

    if (error) return { error: "Impossibile registrare il documento." };

    revalidatePath("/documenti");
    return { success: "Documento registrato." };
  } catch {
    return { error: "Sessione non valida." };
  }
}

export async function inviteTeamMember(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  try {
    const { supabase, user } = await requireUser();
    const email = String(formData.get("email") ?? "").trim();
    const displayName = String(formData.get("display_name") ?? "").trim();
    const roleTitle = String(formData.get("role_title") ?? "").trim();
    const city = String(formData.get("city") ?? "").trim();
    const projectSlug = String(formData.get("project_slug") ?? "villa-aurora").trim();

    if (!email || !displayName) {
      return { error: "Email e nome sono obbligatori." };
    }

    const { data: project } = await supabase
      .from("projects")
      .select("id")
      .eq("slug", projectSlug)
      .maybeSingle();

    if (!project) return { error: "Progetto non trovato." };

    const { error } = await supabase.from("project_members").insert({
      project_id: project.id,
      invited_email: email,
      display_name: displayName,
      role_title: roleTitle || "Collaboratore",
      city: city || null,
      initials: displayName.split(" ").map((p) => p[0]).join("").slice(0, 2).toUpperCase(),
      invited_by: user.id,
      status: "invited",
      presence_status: "Invitato",
    });

    if (error) return { error: "Impossibile inviare l'invito." };

    revalidatePath("/team");
    return { success: "Invito registrato." };
  } catch {
    return { error: "Sessione non valida." };
  }
}

export async function completeActivity(activityId: string): Promise<ActionState> {
  try {
    const { supabase, user } = await requireUser();
    const { error } = await supabase
      .from("activities")
      .update({ status: "done" })
      .eq("id", activityId)
      .eq("user_id", user.id);

    if (error) return { error: "Impossibile completare l'attività." };

    revalidatePath("/attivita");
    revalidatePath("/workspace");
    return { success: "Attività completata." };
  } catch {
    return { error: "Sessione non valida." };
  }
}
