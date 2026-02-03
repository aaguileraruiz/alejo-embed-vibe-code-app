"use client";

import { useEffect, useState, useRef } from "react";
import { Loader2, AlertCircle } from "lucide-react";
import { useUser } from "../context/UserContext";

interface OmniEmbedProps {
  dashboardUuid: string;
}

export default function OmniEmbed({ dashboardUuid }: OmniEmbedProps) {
  const [iframeUrl, setIframeUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { user } = useUser();
  const iframeRef = useRef<HTMLIFrameElement>(null);

  // --- 1. SIGNED URL FETCHING ---
  useEffect(() => {
    let isMounted = true;

    async function fetchSignedUrl() {
      // We don't load the iframe until we have a user context (login)
      if (!dashboardUuid || !user) return;

      setLoading(true);
      setError(null);
      setIframeUrl(null); 

      try {
        const response = await fetch("/api/sign-embed", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ 
            dashboardUuid,
            externalId: user.externalId,
            name: user.name,
            ...(user.brand?.length ? { brand: user.brand } : {}),
          }),
        });

        const data = await response.json().catch(() => ({}));

        if (!response.ok) {
          const serverError = typeof data?.error === "string" ? data.error : "Failed to sign embed URL";
          throw new Error(serverError);
        }

        if (isMounted && data?.url) {
          setIframeUrl(data.url);
        } else if (isMounted) {
          setError("No embed URL returned.");
        }
      } catch (err) {
        if (isMounted) {
          setError(err instanceof Error ? err.message : "Error loading dashboard. Please check your API keys.");
        }
        console.error(err);
      } finally {
        if (isMounted) setLoading(false);
      }
    }

    fetchSignedUrl();

    return () => { isMounted = false; };
  }, [dashboardUuid, user]);


  // --- 2. EVENT LISTENING (CONSUMING EVENTS) ---
  // This allows the parent app (this code) to react to things happening INSIDE Omni.
  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      // Security: Always validate the origin of the message
      // Replace with your actual Omni domain in production
      // if (event.origin !== "https://your-omni-instance.omni.co") return;

      if (event.data && event.data.source === 'omni') {
        
        // Example: Listening for filter changes
        if (event.data.name === 'dashboard:filters') {
          console.log("🎨 Filter Changed inside Omni:", event.data.payload);
          // You could save this state to your own database here
        }

        // Example: Listening for when dashboard finishes loading
        if (event.data.name === 'dashboard:loaded') {
          console.log("✅ Dashboard Loaded successfully");
        }
      }
    };

    window.addEventListener("message", handleMessage);
    return () => window.removeEventListener("message", handleMessage);
  }, []);


  // --- 3. SENDING EVENTS (CONTROLLING OMNI) ---
  // Example helper function to update filters from OUTSIDE the iframe
  const updateOmniFilter = () => {
    if (!iframeRef.current?.contentWindow) return;

    // The message structure depends on Omni's specific event API
    const message = {
      source: 'omni-embed',
      name: 'dashboard:update-filters', // Hypothetical event name
      payload: {
        "Brand": ["Generic Brand A"]
      }
    };

    iframeRef.current.contentWindow.postMessage(message, "*");
  };

  return (
    <div className="w-full h-full bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden relative flex flex-col">
      
      {/* Example Control Bar to demonstrate Sending Events */}
      <div className="bg-gray-50 border-b border-gray-200 p-2 flex justify-end gap-2">
        <button 
          onClick={updateOmniFilter}
          className="text-xs bg-white border border-gray-300 px-3 py-1 rounded hover:bg-gray-100 text-gray-600"
        >
          Demo: Apply External Filter
        </button>
      </div>

      <div className="relative flex-1">
        {/* Loading State */}
        {loading && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-white z-10">
            <Loader2 className="w-10 h-10 text-brand-primary animate-spin mb-4" />
            <p className="text-gray-500 font-medium">Authenticating {user?.name || "User"}...</p>
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-red-50 z-10">
            <AlertCircle className="w-10 h-10 text-red-500 mb-2" />
            <p className="text-red-700 font-medium">{error}</p>
          </div>
        )}

        {/* The Iframe */}
        {iframeUrl && (
          <iframe
            ref={iframeRef}
            src={iframeUrl}
            className="w-full h-full border-0"
            title="Omni Analytics Dashboard"
            allow="clipboard-write" // Needed for 'Copy to Clipboard' features inside Omni
          />
        )}
      </div>
    </div>
  );
}