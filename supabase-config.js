// Supabase project connection config — shared by index.html and admin.html
const SUPABASE_URL = "https://owyafjbxlsuefkappfhf.supabase.co";
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im93eWFmamJ4bHN1ZWZrYXBwZmhmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODUxNTEwNTAsImV4cCI6MjEwMDcyNzA1MH0.qg3u-jnw0ABvNbMqnoSxCEkwDGZBDeCB1X1bb9MJIAw";

const sb = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
