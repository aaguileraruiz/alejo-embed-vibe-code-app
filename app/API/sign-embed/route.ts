import { NextResponse } from 'next/server';
// We use the official Omni Embed SDK for generating signed URLs securely
import { embedSsoDashboard, embedSsoContentDiscovery } from '@omni-co/embed';

interface SignRequest {
  dashboardUuid: string;
  externalId?: string;
  name?: string;
  /** Multi-option user attribute; only pass if your Omni instance has a "brand" User Attribute (Admin > User Attributes). */
  brand?: string[];
}

export async function POST(request: Request) {
  try {
    const body: SignRequest = await request.json();
    const { dashboardUuid, externalId, name, brand } = body;

    // 1. Secure Credentials
    // These should ALWAYS live in server-side environment variables.
    // NEVER expose these to the client.
    const secret = process.env.OMNI_EMBED_SECRET;
    const baseUrl = process.env.OMNI_BASE_URL;

    if (!secret || !baseUrl) {
      return NextResponse.json({ error: 'Server config error: Missing Omni Env Vars (OMNI_EMBED_SECRET, OMNI_BASE_URL)' }, { status: 500 });
    }

    const cleanSecret = secret.trim();
    // Embed URLs must use the embed domain (embed-omniapp.co), not the main app (omniapp.co).
    // SDK expects hostname only (no port); Omni can return 400 if host includes port.
    const base = new URL(baseUrl);
    const omniHostname = base.hostname.includes('embed-omniapp')
      ? base.hostname
      : base.hostname.replace(/\.omniapp\.co$/, '.embed-omniapp.co');
    
    // 2. User Identity & RLS (Row Level Security)
    // In a real app, 'externalId' typically comes from your Auth provider (Auth0, Okta, etc.).
    // This ID is what Omni uses to enforce "Access Filters" (e.g., User A only sees Region A data).
    const userId = (typeof externalId === 'string' ? externalId.trim() : '') || "demo-user@example.com";
    const userName = (typeof name === 'string' ? name.trim() : '') || "Demo User";

    // 3. User Attributes (RLS) — https://docs.omni.co/embed/setup/url-parameters/userAttributes
    // Only pass attributes that exist in your Omni instance (Admin > User Attributes).
    const userAttributes: Record<string, string | string[] | number | number[]> = {};
    if (Array.isArray(brand) && brand.length > 0) {
      userAttributes['brand'] = brand.filter((v): v is string => typeof v === 'string');
    }

    let embedUrl = "";

    // 4. Determine Embed Type
    // 'ask-omni' is a placeholder ID we use to trigger the AI Chat experience
    if (dashboardUuid === 'ask-omni') {
      
      // --- AI / CONTENT DISCOVERY EMBED ---
      // This embeds the "Ask" or "Explore" interface, allowing ad-hoc questions.
      embedUrl = await embedSsoContentDiscovery({
        path: "/chat", 
        secret: cleanSecret,
        host: omniHostname,
        externalId: userId, 
        name: userName,
        userAttributes, // RLS applies here too!
        // Connection Roles define what database connections this user can query
        connectionRoles: {
          "your-connection-uuid-here": "RESTRICTED_QUERIER"
        },
        theme: 'blank', // 'blank' removes Omni nav bars for a cleaner embed
        linkAccess: '__omni_link_access_open',
      });
      
    } else {
      
      // --- STANDARD DASHBOARD EMBED ---
      // This embeds a specific, pre-built dashboard.
      const dashboardOptions: any = {
        contentId: dashboardUuid, 
        secret: cleanSecret, 
        host: omniHostname,
        externalId: userId, 
        name: userName,
        userAttributes, // RLS attributes are passed signed in the URL
        // theme: 'light', // You can specify a custom theme ID here
      };

      embedUrl = await embedSsoDashboard(dashboardOptions);
    }
    
    // Debugging logs to help Sales Engineers verify what's being sent
    console.log("--- Omni Embed Signing ---");
    console.log("User:", userName);
    console.log("Attributes:", userAttributes);
    console.log("Generated URL:", embedUrl);
    console.log("--------------------------");

    return NextResponse.json({ url: embedUrl });

  } catch (error) {
    const message = error instanceof Error ? error.message : 'Failed to sign URL';
    console.error('Signing error:', error);
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
