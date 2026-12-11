export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "17.1"
  }
  public: {
    Tables: {
      profiles: {
        Row: {
          character_name: string
          created_at: string
          email: string | null
          id: string
        }
        ComputedFields: never
        Insert: {
          character_name?: string
          created_at?: string
          email?: string | null
          id: string
        }
        Update: {
          character_name?: string
          created_at?: string
          email?: string | null
          id?: string
        }
        Relationships: []
      }
      qtv_emails: {
        Row: {
          email: string
        }
        ComputedFields: never
        Insert: {
          email: string
        }
        Update: {
          email?: string
        }
        Relationships: []
      }
      temple_accounts: {
        Row: {
          gold: number
          merit: number
          silver: number
          spins: number
          unlocked: boolean
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          gold?: number
          merit?: number
          silver?: number
          spins?: number
          unlocked?: boolean
          updated_at?: string
          user_id: string
        }
        Update: {
          gold?: number
          merit?: number
          silver?: number
          spins?: number
          unlocked?: boolean
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      temple_fortunes: {
        Row: {
          aspect: string
          created_at: string
          fortune_no: number
          id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          aspect: string
          created_at?: string
          fortune_no: number
          id?: string
          user_id: string
        }
        Update: {
          aspect?: string
          created_at?: string
          fortune_no?: number
          id?: string
          user_id?: string
        }
        Relationships: []
      }
      temple_grants: {
        Row: {
          admin_id: string
          created_at: string
          gold: number
          id: string
          merit: number
          note: string
          silver: number
          spins: number
          unlocked: boolean | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          admin_id: string
          created_at?: string
          gold?: number
          id?: string
          merit?: number
          note?: string
          silver?: number
          spins?: number
          unlocked?: boolean | null
          user_id: string
        }
        Update: {
          admin_id?: string
          created_at?: string
          gold?: number
          id?: string
          merit?: number
          note?: string
          silver?: number
          spins?: number
          unlocked?: boolean | null
          user_id?: string
        }
        Relationships: []
      }
      temple_offerings: {
        Row: {
          beneficiary: string
          created_at: string
          id: string
          items: NonNullable<Json>
          merit: number
          silver: number
          to_self: boolean
          user_id: string
        }
        ComputedFields: never
        Insert: {
          beneficiary?: string
          created_at?: string
          id?: string
          items: NonNullable<Json>
          merit: number
          silver: number
          to_self?: boolean
          user_id: string
        }
        Update: {
          beneficiary?: string
          created_at?: string
          id?: string
          items?: NonNullable<Json>
          merit?: number
          silver?: number
          to_self?: boolean
          user_id?: string
        }
        Relationships: []
      }
      temple_spins: {
        Row: {
          created_at: string
          detail: string
          gold: number
          id: string
          prize: string
          silver: number
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          detail?: string
          gold?: number
          id?: string
          prize: string
          silver?: number
          user_id: string
        }
        Update: {
          created_at?: string
          detail?: string
          gold?: number
          id?: string
          prize?: string
          silver?: number
          user_id?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      temple_admin_grant: {
        Args: {
          _admin: string
          _gold: number
          _merit: number
          _note: string
          _silver: number
          _spins: number
          _unlocked: boolean
          _user: string
        }
        Returns: undefined
      }
      temple_apply_fortune: {
        Args: { _aspect: string; _no: number; _user: string }
        Returns: number
      }
      temple_apply_offering: {
        Args: {
          _beneficiary: string
          _items: Json
          _merit: number
          _silver: number
          _to_self: boolean
          _user: string
        }
        Returns: number
      }
      temple_apply_spin: {
        Args: {
          _detail: string
          _gold: number
          _prize: string
          _silver: number
          _user: string
        }
        Returns: number
      }
      temple_week_start: { Args: Record<PropertyKey, never>; Returns: string }
    }
    Enums: {
      app_role: "admin" | "user"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["admin", "user"],
    },
  },
} as const
