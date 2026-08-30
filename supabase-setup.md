# Formulario de contacto → Supabase

El formulario de contacto de la portada guarda cada mensaje en tu base de Supabase y conserva cadenas de respaldo para que nunca se pierda un contacto:

```
Supabase (guarda el registro)  →  formsubmit.co (entrega por correo)  →  mailto (borrador de email)
```

Si Supabase no está configurado (o falla la inserción), el formulario intenta automáticamente la ruta siguiente.

## 1. Crear la tabla (una vez)

1. Abre tu proyecto en [supabase.com](https://supabase.com) (o crea uno — el plan gratuito basta).
2. Ve a **SQL Editor → New query**.
3. Pega el contenido de [`supabase/contact_messages.sql`](supabase/contact_messages.sql) y haz clic en **Run**.

Esto crea la tabla `contact_messages` con:

- `name`, `email`, `role`, `message` — los campos del formulario
- `created_at` — fecha y hora (automática)
- `status` — por defecto `new`, útil para marcar cuáles mensajes ya respondiste
- **RLS de solo-inserción**: los visitantes anónimos solo pueden INSERTAR filas. Nadie puede leer, editar ni borrar tus registros desde el sitio público; los gestionas desde el **Table Editor** de Supabase.

## 2. Conectar el sitio

1. Ve a **Project Settings → API**.
2. Copia **Project URL** y la clave **anon public**.
3. Abre `assets/js/contact-config.js` y reemplaza los dos placeholders:

```js
supabaseUrl: 'YOUR_SUPABASE_URL',        // https://xxxx.supabase.co
supabaseAnonKey: 'YOUR_SUPABASE_ANON_KEY',
```

La lógica vive en `_includes/figma-footer.html` (lee esa configuración) y mapea los campos del formulario así: `nombre→name`, `email→email`, `rol→role`, `mensaje→message`.

## 3. Desplegar y probar

Haz push del sitio, envía un mensaje de prueba y revisa en Supabase **Table Editor → contact_messages**: la fila debe aparecer con `status = new`.

## Notas

- La clave `anon` es pública por diseño; la seguridad viene de la política RLS de solo-inserción (nadie puede leer tus registros desde la web).
- Campo trampa (honeypot) `_honey`: si un bot lo rellena, el envío se descarta en silencio.
- El botón se deshabilita con estado "Enviando…" durante el envío y muestra confirmación o error bilingüe (ES/EN).
- Endurecimiento opcional más adelante: Captcha de Supabase o una edge function de rate-limiting.
