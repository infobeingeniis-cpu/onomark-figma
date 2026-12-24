# Figma Community — ficha lista para pegar + paso exacto de publicación

Todo el contenido de la ficha está redactado. Lo único que falta es la cuenta
de Xavier (la publicación se hace desde la app de escritorio de Figma con su
sesión y su 2FA). **No se ha enviado nada a revisión.**

## Paso exacto (único, con la cuenta de Xavier)

1. Instalar/abrir la **app de escritorio de Figma** e iniciar sesión con la
   cuenta de Xavier. Confirmar que la cuenta tiene **2FA activado**
   (Figma lo exige para publicar plugins).
2. En cualquier archivo: **Plugins → Development → New plugin…** → crear un
   plugin vacío una sola vez para que Figma asigne un **ID numérico real**, y
   copiar ese `id` en el `manifest.json` de este repo (sustituye el marcador
   `onomark-brand-check-dev`). Alternativa: Figma puede asignar el ID en el
   propio momento de publicar.
3. **Plugins → Development → Import plugin from manifest…** → elegir el
   `manifest.json` de este repo. Probar el plugin en un archivo
   (nombre `NIKE` → conflicto; un nombre inventado → libre).
4. **Plugins → Manage plugins** → menú del plugin → **Publish**.
5. Completar el formulario con la ficha de abajo (icono, portada, textos,
   categoría, contacto de soporte) y enviar. Figma muestra la insignia
   «In review» hasta aprobarlo.
6. (Opcional, recomendado para equipos) Rellenar el formulario voluntario de
   seguridad de Figma: backend = API pública de ONOMARK
   (`https://nqnqpbusjrsartwjfznu.supabase.co/functions/v1/onomark-gateway`),
   sin almacenamiento de datos de Figma fuera del dispositivo, la clave del
   usuario vive solo en su `clientStorage` local. Su revisión puede tardar
   hasta 2 semanas y no bloquea la publicación.
7. **Credenciales de prueba para el revisor:** el plugin necesita una clave
   de la API de ONOMARK con créditos (el chequeo de marcas cuesta 100
   créditos; la probada gratuita de 25 no alcanza). Antes de enviar, pedir a
   support@onomark.com una **clave de revisión con créditos de prueba** y
   pegarla en las notas para el revisor, junto con el ejemplo:
   nombre `NIKE`, registros US+CA → veredicto `conflict`.

## Ficha (copiar y pegar)

- **Nombre:** ONOMARK Brand Check
- **Tagline (1 línea):** Check a brand name against US & Canada trademarks before you fall in love with the logo.
- **Categoría sugerida:** Branding (si no aparece, Productivity)
- **Etiquetas:** trademark, brand, naming, logo, legal, name check
- **Contacto de soporte (obligatorio):** support@onomark.com
- **Web:** https://onomark.com/developers/
- **Descripción:**

> You are designing the logo. Is the name already taken?
>
> ONOMARK Brand Check searches live trademark registers in the United States
> and Canada from inside Figma and answers in plain language: a verdict
> (conflict, high risk, review, or clear), up to 10 matching trademarks with
> their owner, classes, status and similarity, and an explanation of the risk.
>
> How it works:
> 1. Get a free ONOMARK API key at onomark.com/developers (25 free trial credits, no card).
> 2. Paste the key in the plugin's Settings — it is stored only on your device.
> 3. Type the name, or select the text layer that holds it, and press Check.
>
> Each trademark check costs 100 credits on your own ONOMARK account (50 at
> higher monthly volume); if a check cannot be completed, the charge is fully
> refunded. You can also export the selected frame or logo as a PNG from the
> same panel.
>
> The plugin talks only to the ONOMARK API. Your key is sent only as the
> x-api-key header of your own checks. Support: support@onomark.com
>
> This is an automated check, not legal advice.

## Activos (en `assets/`)

- **Icono 128×128:** `assets/icon-128.png` (isotipo del monóculo)
- **Portada 1920×1080:** `assets/cover-1920x1080.png`
- **Archivo de prueba (playground):** recomendado — un archivo de Figma
  duplicable con un logo de ejemplo y el texto «VELORA» para probar el
  plugin en un clic. Se crea en 5 minutos desde la cuenta al publicar.
- Hasta 9 imágenes extra opcionales: reutilizar las capturas de
  `onomark-web-2026-12-23/lanzamiento/imagenes/`.
