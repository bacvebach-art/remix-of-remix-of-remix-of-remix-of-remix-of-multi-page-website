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
      mv_accounts: {
        Row: {
          tokens: number
          user_id: string
        }
        ComputedFields: never
        Insert: {
          tokens?: number
          user_id: string
        }
        Update: {
          tokens?: number
          user_id?: string
        }
        Relationships: []
      }
      mv_batches: {
        Row: {
          case_id: number
          choices: number[]
          consumed: boolean
          created_at: string
          id: string
          keyword: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          case_id: number
          choices: number[]
          consumed?: boolean
          created_at?: string
          id?: string
          keyword: string
          user_id: string
        }
        Update: {
          case_id?: number
          choices?: number[]
          consumed?: boolean
          created_at?: string
          id?: string
          keyword?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "mv_batches_case_id_fkey"
            columns: ["case_id"]
            isOneToOne: false
            referencedRelation: "mv_cases"
            referencedColumns: ["id"]
          },
        ]
      }
      mv_cases: {
        Row: {
          enabled: boolean
          id: number
          name: string
          start_date: string | null
        }
        ComputedFields: never
        Insert: {
          enabled?: boolean
          id: number
          name: string
          start_date?: string | null
        }
        Update: {
          enabled?: boolean
          id?: number
          name?: string
          start_date?: string | null
        }
        Relationships: []
      }
      mv_checks: {
        Row: {
          author_name: string
          created_at: string
          id: string
          post_id: string
          success: boolean
          user_id: string
          witness: boolean
        }
        ComputedFields: never
        Insert: {
          author_name?: string
          created_at?: string
          id?: string
          post_id: string
          success: boolean
          user_id: string
          witness?: boolean
        }
        Update: {
          author_name?: string
          created_at?: string
          id?: string
          post_id?: string
          success?: boolean
          user_id?: string
          witness?: boolean
        }
        Relationships: [
          {
            foreignKeyName: "mv_checks_post_id_fkey"
            columns: ["post_id"]
            isOneToOne: false
            referencedRelation: "mv_posts"
            referencedColumns: ["id"]
          },
        ]
      }
      mv_clues: {
        Row: {
          capacity: number
          case_id: number
          enabled: boolean
          erasable: boolean
          erased: boolean
          from_day: number
          id: number
          keyword: string
          reduce_max: number
          reduced: number
          tier: number
          to_day: number | null
        }
        ComputedFields: never
        Insert: {
          capacity: number
          case_id: number
          enabled?: boolean
          erasable?: boolean
          erased?: boolean
          from_day?: number
          id: number
          keyword: string
          reduce_max?: number
          reduced?: number
          tier: number
          to_day?: number | null
        }
        Update: {
          capacity?: number
          case_id?: number
          enabled?: boolean
          erasable?: boolean
          erased?: boolean
          from_day?: number
          id?: number
          keyword?: string
          reduce_max?: number
          reduced?: number
          tier?: number
          to_day?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "mv_clues_case_id_fkey"
            columns: ["case_id"]
            isOneToOne: false
            referencedRelation: "mv_cases"
            referencedColumns: ["id"]
          },
        ]
      }
      mv_events: {
        Row: {
          created_at: string
          detail: string
          gold: number
          id: string
          kind: string
          qty: number
          tier: number
          tokens: number
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          detail?: string
          gold?: number
          id?: string
          kind: string
          qty?: number
          tier?: number
          tokens?: number
          user_id: string
        }
        Update: {
          created_at?: string
          detail?: string
          gold?: number
          id?: string
          kind?: string
          qty?: number
          tier?: number
          tokens?: number
          user_id?: string
        }
        Relationships: []
      }
      mv_members: {
        Row: {
          audience: string
          clan: boolean
          mainline: boolean
          user_id: string
        }
        ComputedFields: never
        Insert: {
          audience?: string
          clan?: boolean
          mainline?: boolean
          user_id: string
        }
        Update: {
          audience?: string
          clan?: boolean
          mainline?: boolean
          user_id?: string
        }
        Relationships: []
      }
      mv_posts: {
        Row: {
          content: string
          created_at: string
          id: string
          scope: string
        }
        ComputedFields: never
        Insert: {
          content: string
          created_at?: string
          id: string
          scope: string
        }
        Update: {
          content?: string
          created_at?: string
          id?: string
          scope?: string
        }
        Relationships: [
          {
            foreignKeyName: "mv_posts_id_fkey"
            columns: ["id"]
            isOneToOne: true
            referencedRelation: "mv_rumors"
            referencedColumns: ["id"]
          },
        ]
      }
      mv_reasonings: {
        Row: {
          case_id: number
          content: string
          created_at: string
          id: string
          links: string
          note: string
          reviewed_at: string | null
          reward: number
          score: number | null
          status: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          case_id: number
          content: string
          created_at?: string
          id?: string
          links?: string
          note?: string
          reviewed_at?: string | null
          reward?: number
          score?: number | null
          status?: string
          user_id: string
        }
        Update: {
          case_id?: number
          content?: string
          created_at?: string
          id?: string
          links?: string
          note?: string
          reviewed_at?: string | null
          reward?: number
          score?: number | null
          status?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "mv_reasonings_case_id_fkey"
            columns: ["case_id"]
            isOneToOne: false
            referencedRelation: "mv_cases"
            referencedColumns: ["id"]
          },
        ]
      }
      mv_receipts: {
        Row: {
          body: string
          clue_id: number
          created_at: string
          id: string
          tier: number
          title: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          body: string
          clue_id: number
          created_at?: string
          id?: string
          tier: number
          title: string
          user_id: string
        }
        Update: {
          body?: string
          clue_id?: number
          created_at?: string
          id?: string
          tier?: number
          title?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "mv_receipts_clue_id_fkey"
            columns: ["clue_id"]
            isOneToOne: false
            referencedRelation: "mv_clues"
            referencedColumns: ["id"]
          },
        ]
      }
      mv_recipients: {
        Row: {
          post_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          post_id: string
          user_id: string
        }
        Update: {
          post_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "mv_recipients_post_id_fkey"
            columns: ["post_id"]
            isOneToOne: false
            referencedRelation: "mv_posts"
            referencedColumns: ["id"]
          },
        ]
      }
      mv_rumors: {
        Row: {
          content: string
          context: string
          created_at: string
          id: string
          note: string
          overreach: boolean
          reviewed_at: string | null
          scope: string
          status: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          content: string
          context: string
          created_at?: string
          id?: string
          note?: string
          overreach?: boolean
          reviewed_at?: string | null
          scope: string
          status?: string
          user_id: string
        }
        Update: {
          content?: string
          context?: string
          created_at?: string
          id?: string
          note?: string
          overreach?: boolean
          reviewed_at?: string | null
          scope?: string
          status?: string
          user_id?: string
        }
        Relationships: []
      }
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
      mv_action: {
        Args: { _action: string; _data?: Json; _user: string }
        Returns: Json
      }
      mv_week_start: { Args: { _hour?: number }; Returns: string }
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
