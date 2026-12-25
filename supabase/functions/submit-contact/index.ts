import { createClient } from "npm:@supabase/supabase-js@2";
import { corsHeaders } from "npm:@supabase/supabase-js@2/cors";
import { notifyOwner } from "npm:@lovable.dev/email-js@0.12.0";
import { z } from "npm:zod@3.25.76";

const contactSchema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.string().trim().email().max(255),
  subject: z.string().trim().min(2).max(150),
  message: z.string().trim().min(10).max(2000),
  trap: z.string().max(200).optional().default(""),
});

const jsonResponse = (body: Record<string, unknown>, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  if (req.method !== "POST") {
    return jsonResponse({ error: "Méthode non autorisée" }, 405);
  }

  try {
    const input = await req.json();
    const parsed = contactSchema.safeParse(input);

    if (!parsed.success) {
      return jsonResponse({ error: "Les informations envoyées sont invalides" }, 400);
    }

    const { name, email, subject, message, trap } = parsed.data;
    const id = crypto.randomUUID();
    const supabaseAdmin = createClient(
      Deno.env.get("SUPABASE_URL") ?? "",
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? "",
    );

    const { error: insertError } = await supabaseAdmin
      .from("contact_submissions")
      .insert({ id, name, email, subject, message });

    if (insertError) {
      console.error("Contact submission insert failed:", insertError.message);
      return jsonResponse({ error: "Le message n’a pas pu être enregistré" }, 500);
    }

    if (trap) {
      return jsonResponse({ ok: true });
    }

    const result = await notifyOwner(
      {
        subject: "Nouveau message depuis le site Technowle.",
        text: `Nom : ${name}\nEmail : ${email}\nSujet : ${subject}\n\n${message}`,
        replyTo: email,
      },
      {
        apiKey: Deno.env.get("LOVABLE_API_KEY") ?? "",
        idempotencyKey: `contact-${id}`,
      },
    );

    console.log("owner notification", JSON.stringify(result));

    return jsonResponse({ ok: true });
  } catch (error) {
    console.error(
      "Contact submission failed:",
      error instanceof Error ? error.message : "Unknown error",
    );
    return jsonResponse({ error: "Une erreur est survenue" }, 500);
  }
});
