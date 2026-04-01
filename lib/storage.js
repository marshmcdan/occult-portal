import { createClient } from "@supabase/supabase-js";

function getSupabaseClient() {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!url || !key) {
    return null;
  }

  return createClient(url, key, {
    auth: {
      autoRefreshToken: false,
      persistSession: false
    }
  });
}

export async function storeSubmission(submission) {
  const client = getSupabaseClient();

  if (!client) {
    return {
      saved: false,
      provider: "none",
      message: "Supabase is not configured."
    };
  }

  const { error } = await client.from("numerology_submissions").insert(submission);

  if (error) {
    return {
      saved: false,
      provider: "supabase",
      message: error.message
    };
  }

  return {
    saved: true,
    provider: "supabase",
    message: "Submission saved."
  };
}
