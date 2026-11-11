import { validateQuote, type QuoteRequest } from "@/lib/quote";

/**
 * Reçoit les demandes de devis envoyées par le formulaire.
 *
 * Aucun service d'envoi d'e-mail n'est encore branché : tant que ce n'est pas
 * fait, la route répond « non configuré » et le formulaire affiche un message
 * qui oriente le visiteur vers WhatsApp. Le service sera choisi avec vous,
 * et sa clé sera stockée dans les variables d'environnement, jamais dans le code.
 */
export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "invalid" }, { status: 400 });
  }

  // Champ invisible rempli uniquement par les robots : on ignore la demande.
  if (typeof body.site === "string" && body.site !== "") {
    return Response.json({ ok: true });
  }

  const data: QuoteRequest = {
    nom: String(body.nom ?? ""),
    contact: String(body.contact ?? ""),
    formule: String(body.formule ?? ""),
    projet: String(body.projet ?? ""),
  };

  const errors = validateQuote(data);
  if (Object.keys(errors).length > 0) {
    return Response.json({ error: "invalid", errors }, { status: 422 });
  }

  const delivered = await deliverQuote(data);
  if (!delivered) {
    return Response.json({ error: "not_configured" }, { status: 503 });
  }

  return Response.json({ ok: true });
}

/** À relier au service d'envoi choisi. Renvoie true si la demande est bien transmise. */
async function deliverQuote(data: QuoteRequest): Promise<boolean> {
  if (process.env.NODE_ENV === "development") {
    console.info("[devis] Demande reçue (non transmise, aucun service configuré) :", data.formule);
  }
  return false;
}
