import {
  validateContactForm,
  type ContactFormValues,
} from "@/lib/validation";

function parseBody(raw: unknown): ContactFormValues | null {
  if (!raw || typeof raw !== "object") return null;
  const record = raw as Record<string, unknown>;

  return {
    name: typeof record.name === "string" ? record.name.trim() : "",
    email: typeof record.email === "string" ? record.email.trim() : "",
    company: typeof record.company === "string" ? record.company.trim() : "",
    service: typeof record.service === "string" ? record.service.trim() : "",
    details: typeof record.details === "string" ? record.details.trim() : "",
  };
}

export async function POST(request: Request) {
  let parsed: ContactFormValues | null = null;

  try {
    const json: unknown = await request.json();
    parsed = parseBody(json);
  } catch {
    return Response.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }

  if (!parsed) {
    return Response.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }

  const errors = validateContactForm(parsed);
  if (Object.keys(errors).length > 0) {
    return Response.json(
      { ok: false, error: "Please check the highlighted fields.", errors },
      { status: 400 }
    );
  }

  const webhookUrl = process.env.GOOGLE_SHEETS_WEBHOOK_URL?.trim();
  if (!webhookUrl) {
    return Response.json(
      {
        ok: false,
        error:
          "Google Sheets integration is not configured yet. Add GOOGLE_SHEETS_WEBHOOK_URL to .env.local and restart the server.",
      },
      { status: 503 }
    );
  }

  try {
    const upstream = await fetch(webhookUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(parsed),
      redirect: "follow",
    });

    if (upstream.url.includes("accounts.google.com")) {
      return Response.json(
        {
          ok: false,
          error:
            "Apps Script requires login. In Apps Script click Deploy -> Manage deployments -> Edit -> set 'Who has access' to 'Anyone', then deploy.",
        },
        { status: 502 }
      );
    }

    if (!upstream.ok) {
      return Response.json(
        {
          ok: false,
          error: "Could not save your enquiry right now. Please try again.",
        },
        { status: 502 }
      );
    }

    const contentType = upstream.headers.get("content-type") ?? "";
    if (contentType.includes("application/json")) {
      const result = (await upstream.json()) as {
        ok?: boolean;
        error?: string;
      };
      if (result.ok === false) {
        return Response.json(
          {
            ok: false,
            error:
              result.error ||
              "Could not record your enquiry in Google Sheets.",
          },
          { status: 502 }
        );
      }
    }

    return Response.json({ ok: true }, { status: 200 });
  } catch {
    return Response.json(
      {
        ok: false,
        error: "Network error while sending your enquiry. Please try again.",
      },
      { status: 502 }
    );
  }
}
