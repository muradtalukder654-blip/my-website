import { createClient } from "@/lib/supabase/server";

export async function getFeaturedProducts() {
  const supabase = await createClient();
  const { data } = await supabase
    .from("products")
    .select("*, product_images(*)")
    .eq("status","active")
    .eq("featured",true)
    .order("created_at",{ascending:false});
  return data ?? [];
}

export async function getProducts() {
  const supabase = await createClient();
  const { data } = await supabase
    .from("products")
    .select("*, product_images(*)")
    .eq("status","active")
    .order("created_at",{ascending:false});
  return data ?? [];
}

export async function getProductBySlug(slug:string) {
  const supabase = await createClient();
  const { data } = await supabase
    .from("products")
    .select("*, product_images(*), product_variants(*)")
    .eq("slug",slug)
    .eq("status","active")
    .single();
  return data;
}