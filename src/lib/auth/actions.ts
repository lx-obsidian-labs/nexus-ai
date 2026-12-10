"use server"

import { createClient, createAdminClient } from "@/lib/supabase/server"
import { revalidatePath } from "next/cache"

function getAppUrl(): string {
  const appUrl = process.env.NEXT_PUBLIC_APP_URL?.trim()
  if (appUrl) return appUrl

  const vercelUrl = process.env.VERCEL_URL?.trim()
  return vercelUrl ? `https://${vercelUrl}` : "http://localhost:3000"
}

export async function signUp(email: string, password: string, fullName?: string) {
  try {
    const supabase = await createClient()

    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { full_name: fullName },
        emailRedirectTo: `${getAppUrl()}/auth/callback`,
      },
    })

    if (error) return { error: error.message }

    if (data.user) {
      try {
        const admin = await createAdminClient()
        await admin.from("profiles").upsert({
          id: data.user.id,
          username: email,
          full_name: fullName ?? null,
        }, { onConflict: "id" })
        await admin.from("user_settings").upsert({
          id: data.user.id,
        }, { onConflict: "id" })
      } catch {
        // profile/settings may already exist from trigger — ignore
      }
    }

    revalidatePath("/", "layout")
    return { error: null }
  } catch (e) {
    return { error: e instanceof Error ? e.message : "Unexpected error" }
  }
}

export async function signIn(email: string, password: string) {
  const supabase = await createClient()

  const { error } = await supabase.auth.signInWithPassword({ email, password })
  if (error) throw error
  revalidatePath("/", "layout")
}

export async function signInWithGoogle() {
  const supabase = await createClient()

  const { data, error } = await supabase.auth.signInWithOAuth({
    provider: "google",
    options: {
      redirectTo: `${getAppUrl()}/auth/callback`,
    },
  })

  if (error) throw error
  return data
}

export async function signOut() {
  const supabase = await createClient()

  const { error } = await supabase.auth.signOut()
  if (error) throw error
  revalidatePath("/", "layout")
}

export async function resetPassword(email: string) {
  const supabase = await createClient()

  const { error } = await supabase.auth.resetPasswordForEmail(email, {
    redirectTo: `${getAppUrl()}/auth/callback?next=update-password`,
  })

  if (error) throw error
}

export async function getSession() {
  const supabase = await createClient()
  const { data: { session } } = await supabase.auth.getSession()
  return session
}

export async function getUser() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  return user
}
