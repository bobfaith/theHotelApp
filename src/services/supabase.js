import { createClient } from "@supabase/supabase-js";

export const supabaseUrl = "https://ybfseevzdpsvxizkqvdy.supabase.co";

const supabaseKey =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InliZnNlZXZ6ZHBzdnhpemtxdmR5Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTA4NDYxMTgsImV4cCI6MjA2NjQyMjExOH0.Dk2xbeaF4wKLUE8thjn2NUsP_4xWzNh5qujrO6oJngg";

const supabase = createClient(supabaseUrl, supabaseKey);

export default supabase;
