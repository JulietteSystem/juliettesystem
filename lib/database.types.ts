export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[];

export type Database = {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          full_name: string | null;
          avatar_url: string | null;
          role: string;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          full_name?: string | null;
          avatar_url?: string | null;
          role?: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          full_name?: string | null;
          avatar_url?: string | null;
          role?: string;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      clients: {
        Row: {
          id: string;
          user_id: string;
          slug: string;
          name: string;
          subtitle: string | null;
          city: string | null;
          phone: string | null;
          email: string | null;
          notes: string | null;
          client_since: string | null;
          active_project: string | null;
          last_contact_at: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          slug: string;
          name: string;
          subtitle?: string | null;
          city?: string | null;
          phone?: string | null;
          email?: string | null;
          notes?: string | null;
          client_since?: string | null;
          active_project?: string | null;
          last_contact_at?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          slug?: string;
          name?: string;
          subtitle?: string | null;
          city?: string | null;
          phone?: string | null;
          email?: string | null;
          notes?: string | null;
          client_since?: string | null;
          active_project?: string | null;
          last_contact_at?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      projects: {
        Row: {
          id: string;
          user_id: string;
          client_id: string | null;
          slug: string;
          name: string;
          description: string | null;
          location: string | null;
          progress: number;
          status: string;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          client_id?: string | null;
          slug: string;
          name: string;
          description?: string | null;
          location?: string | null;
          progress?: number;
          status?: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          client_id?: string | null;
          slug?: string;
          name?: string;
          description?: string | null;
          location?: string | null;
          progress?: number;
          status?: string;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      activities: {
        Row: {
          id: string;
          user_id: string;
          project_id: string | null;
          client_id: string | null;
          title: string;
          description: string | null;
          due_date: string | null;
          status: string;
          priority: string;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          project_id?: string | null;
          client_id?: string | null;
          title: string;
          description?: string | null;
          due_date?: string | null;
          status?: string;
          priority?: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          project_id?: string | null;
          client_id?: string | null;
          title?: string;
          description?: string | null;
          due_date?: string | null;
          status?: string;
          priority?: string;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      documents: {
        Row: {
          id: string;
          user_id: string;
          project_id: string | null;
          client_id: string | null;
          name: string;
          file_type: string | null;
          storage_path: string | null;
          status: string;
          meta: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          project_id?: string | null;
          client_id?: string | null;
          name: string;
          file_type?: string | null;
          storage_path?: string | null;
          status?: string;
          meta?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          project_id?: string | null;
          client_id?: string | null;
          name?: string;
          file_type?: string | null;
          storage_path?: string | null;
          status?: string;
          meta?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
};

export type Profile = Database["public"]["Tables"]["profiles"]["Row"];
export type Client = Database["public"]["Tables"]["clients"]["Row"];
export type Project = Database["public"]["Tables"]["projects"]["Row"];
export type Activity = Database["public"]["Tables"]["activities"]["Row"];
export type Document = Database["public"]["Tables"]["documents"]["Row"];
