import { NhostClient } from "@nhost/react";

// Configure with your Nhost project details
// Replace these with your actual Nhost subdomain and region
const nhost = new NhostClient({
  subdomain: import.meta.env.VITE_NHOST_SUBDOMAIN || "YOUR_NHOST_SUBDOMAIN",
  region: import.meta.env.VITE_NHOST_REGION || "YOUR_NHOST_REGION",
});

export default nhost;
