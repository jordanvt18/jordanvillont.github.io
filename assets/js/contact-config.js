/* ============================================================
   Formulario de contacto — credenciales de Supabase
   ------------------------------------------------------------
   1. Ejecuta supabase/contact_messages.sql una vez en el SQL
      editor de Supabase (crea la tabla contact_messages con RLS
      de solo-inserción).
   2. Supabase Dashboard → Project Settings → API:
      - copia "Project URL"          → supabaseUrl
      - copia la clave "anon public" → supabaseAnonKey
   3. Reemplaza los dos placeholders de abajo y despliega.

   Cadena de respaldo del formulario:
   Supabase (guarda el registro) → formsubmit.co (entrega por
   correo) → mailto (borrador de email). Sin configurar Supabase,
   el formulario sigue funcionando igual que hoy.

   Mapeo formulario → columnas:
   nombre→name · email→email · rol→role · mensaje→message

   La clave anon es pública por diseño; la tabla solo acepta
   INSERT anónimo (ver política RLS en el SQL). Nunca uses aquí
   la clave service_role.
   ============================================================ */
window.CONTACT_SUPABASE = {
  supabaseUrl: 'YOUR_SUPABASE_URL',
  supabaseAnonKey: 'YOUR_SUPABASE_ANON_KEY',
  table: 'contact_messages'
};
