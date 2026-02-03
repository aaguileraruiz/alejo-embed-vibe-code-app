import { NextResponse } from 'next/server';
// We use the official Omni Embed SDK for generating signed URLs securely
import { embedSsoDashboard, embedSsoContentDiscovery } from '@omni-co/embed';

interface SignRequest {
  dashboardUuid: string;
  externalId?: string; 
  name?: string;
}

export async function POST(request: Request) {
  try {
    const body: SignRequest = await request.json();
    const { dashboardUuid, externalId, name } = body;

    // 1. Secure Credentials
    // These should ALWAYS live in server-side environment variables.
    // NEVER expose these to the client.
    const secret = process.env.OMNI_EMBED_SECRET;
    const baseUrl = process.env.OMNI_BASE_URL;

    if (!secret || !baseUrl) {
      return NextResponse.json({ error: 'Server config error: Missing Omni Env Vars' }, { status: 500 });
    }

    const cleanSecret = secret.trim();
    const omniHost = new URL(baseUrl).host;
    
    // 2. User Identity & RLS (Row Level Security)
    // In a real app, 'externalId' typically comes from your Auth provider (Auth0, Okta, etc.).
    // This ID is what Omni uses to enforce "Access Filters" (e.g., User A only sees Region A data).
    const userId = externalId || "demo-user@example.com";
    const userName = name || "Demo User";

    // 3. User Attributes (The Magic of RLS)
    // You map your app's user properties to Omni User Attributes.
    // Example: If a user is a "Store Manager", you pass their store ID here.
    // Omni uses this attribute to filter the SQL query automatically.
    const userAttributes: Record<string, any> = {};
    
    // DEMO LOGIC: Simulating different data views based on the logged-in user
    if (userName === 'Regional Manager') {
      userAttributes['region_id'] = 3; // Only see data for Region 3
    } else if (userName === 'Headquarters') {
      userAttributes['region_id'] = 0; // 0 might represent "All Access" in your data model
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
        host: omniHost,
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
        host: omniHost,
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
    console.error('Signing error:', error);
    return NextResponse.json({ error: 'Failed to sign URL' }, { status: 500 });
  }
}