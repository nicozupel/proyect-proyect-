# 🧙‍♂️ Frodo eBooks - Sitio Web Completo

**Sitio web de eBooks educativos sobre IA para niños + Sorteo de viaje a París**

---

## 📁 Estructura del Proyecto

```
frodo-ebooks/
│
├── index.html              # Página principal con libros y sorteo
├── participants.html       # Página de participantes del sorteo
├── admin.html             # Formulario para agregar participantes manualmente
├── styles.css             # Estilos (tema fantasy inspirado en LOTR)
├── script.js              # JavaScript para filtros y funciones
├── participants.js        # JavaScript para página de participantes
├── participants.json      # Base de datos de participantes (JSON)
│
├── images/                # Carpeta para portadas de libros
│   └── (tus imágenes aquí)
│
└── docs/                  # Documentación
    ├── INSTAGRAM_STRATEGY.md          # Estrategia completa de Instagram
    └── RECOMENDACIONES_ESCALAMIENTO.md # Guía de crecimiento del negocio
```

---

## 🚀 CÓMO USAR ESTE SITIO WEB

### 1. AGREGAR UN NUEVO LIBRO

Abre `index.html` y busca la sección `<!-- ========== AGREGAR MÁS LIBROS AQUÍ ========== -->`

Copia este código y personalízalo:

```html
<!-- ========== LIBRO NUEVO ========== -->
<div class="book-card" data-category="tecnologia">
    <div class="book-cover">
        <img src="images/mi-libro.jpg" alt="Título del Libro" onerror="this.src='https://via.placeholder.com/300x400/4A5568/FFFFFF?text=Mi+Libro'">
        <span class="badge-ai">Generado con IA</span>
    </div>
    <div class="book-info">
        <h3>Título del Libro Nuevo</h3>
        <p class="author">Por: AI EdTech</p>
        <p class="age-range">👶 Edad: 8-12 años</p>
        <p class="description">Descripción breve del libro y qué van a aprender los niños...</p>
        <div class="book-footer">
            <span class="price">$2,500 ARS</span>
            <button class="btn-buy" onclick="buyBook('Título del Libro Nuevo', 2500)">
                Comprar & Participar 🎁
            </button>
        </div>
    </div>
</div>
```

**Campos a personalizar:**
- `data-category`: Puede ser "tecnologia", "fantasia", o "ciencia"
- `src="images/mi-libro.jpg"`: Ruta a la imagen de portada
- `alt`: Título del libro (para SEO)
- `<h3>`: Título visible del libro
- `age-range`: Edad recomendada
- `description`: Descripción del libro
- `price`: Precio en ARS
- `onclick="buyBook('Título', precio)"`: Usa el título exacto y precio

### 2. CAMBIAR IMÁGENES DE LIBROS

1. Guarda tus imágenes en la carpeta `images/`
2. Nombra las imágenes claramente: `libro-ia-ninos.jpg`
3. En el HTML, cambia: `<img src="images/libro-ia-ninos.jpg">`

**Tamaño recomendado de imágenes:**
- Dimensiones: 300x400 píxeles
- Formato: JPG o PNG
- Peso: < 200KB (para cargar rápido)

### 3. AGREGAR PARTICIPANTE MANUALMENTE

**Opción A: Usando el formulario (Recomendado)**

1. Abre `admin.html` en tu navegador
2. Completa el formulario con los datos del participante
3. Click en "Generar Código JSON"
4. Copia el código generado
5. Abre `participants.json`
6. Pega el código dentro del array `"participants"`
7. Asegúrate de agregar una **coma** después del participante anterior
8. Guarda el archivo

**Ejemplo de participants.json:**

```json
{
  "participants": [
    {
      "id": 1,
      "name": "María González",
      "email": "maria@example.com",
      "username": "maria.gonzalez",
      "book": "El Reino de la Inteligencia Artificial",
      "payment_method": "Mercado Pago",
      "date": "2025-01-15",
      "tickets": 1
    },
    {
      "id": 2,
      "name": "Juan Pérez",
      "email": "juan@example.com",
      "username": "juanperez",
      "book": "Codificando el Futuro",
      "payment_method": "Transferencia",
      "date": "2025-01-16",
      "tickets": 1
    }
    ← AGREGAR NUEVA COMA AQUÍ ANTES DE PEGAR EL NUEVO PARTICIPANTE
  ],
  "raffle_date": "2025-03-31",
  "total_tickets": 2
}
```

**Opción B: Editar JSON directamente**

Si te sientes cómodo, puedes editar `participants.json` directamente siguiendo la estructura.

### 4. CAMBIAR FECHA DEL SORTEO

Abre `participants.json` y cambia:

```json
"raffle_date": "2025-03-31"
```

También actualiza en `index.html` la sección:

```html
<p class="highlight-date">31 de Marzo 2025</p>
```

### 5. PERSONALIZAR COLORES Y ESTILOS

Abre `styles.css` y busca la sección `:root`:

```css
:root {
    --primary-gold: #D4AF37;      /* Color dorado principal */
    --primary-deep: #2C1810;      /* Marrón oscuro */
    --secondary-green: #3A5A40;   /* Verde bosque */
    --accent-red: #8B3A3A;        /* Rojo acento */
    --bg-parchment: #F5E6D3;      /* Fondo pergamino */
}
```

Cambia los códigos de color hexadecimal (#XXXXXX) por los que prefieras.

### 6. CAMBIAR TEXTOS PRINCIPALES

**Nombre del sitio:**
En `index.html` y `participants.html`, busca:
```html
<h1>🧙‍♂️ Frodo eBooks</h1>
```

**Tagline:**
```html
<p class="tagline">Aventuras Educativas para Pequeños Exploradores</p>
```

**Título del sorteo:**
```html
<h2>¡Gana un Viaje a París para 2 Personas! ✨🗼</h2>
```

---

## 🌐 SUBIR A HOSTING

### Opción 1: Netlify (Recomendado - Gratis)

1. Crea cuenta en [netlify.com](https://netlify.com)
2. Arrastra toda la carpeta `frodo-ebooks` al panel
3. ¡Listo! Te dan una URL tipo `frodo-ebooks.netlify.app`
4. Puedes conectar tu dominio propio

### Opción 2: Vercel (Gratis)

1. Crea cuenta en [vercel.com](https://vercel.com)
2. Conecta con GitHub o arrastra la carpeta
3. Deploy automático

### Opción 3: Hosting tradicional (Hostinger, etc.)

1. Compra hosting
2. Sube archivos vía FTP
3. Configura dominio

---

## 🔧 PRÓXIMOS PASOS TÉCNICOS

### Inmediatos (Semana 1)

- [ ] Subir sitio a hosting
- [ ] Comprar dominio (ej: frodoebooks.com)
- [ ] Conectar dominio al hosting
- [ ] Instalar SSL (HTTPS) - usualmente gratis
- [ ] Testear en móvil

### Importantes (Mes 1)

- [ ] Integrar Mercado Pago API (pagos automáticos)
- [ ] Configurar Google Analytics
- [ ] Configurar Meta Pixel (Instagram/Facebook)
- [ ] Automatizar envío de eBooks por email
- [ ] Automatizar actualización de participants.json

### Mejoras Futuras

- [ ] Base de datos real (Firebase o PostgreSQL)
- [ ] Backend con Node.js o Python
- [ ] Sistema de login para clientes
- [ ] Dashboard de administración
- [ ] App móvil

---

## 📱 INTEGRACIÓN CON MERCADO PAGO

Para automatizar los pagos, necesitas:

1. **Cuenta de Mercado Pago Vendedor**
2. **Obtener credenciales (Access Token)**
3. **Implementar API**

**Ejemplo básico (Node.js):**

```javascript
const mercadopago = require('mercadopago');

mercadopago.configure({
    access_token: 'TU_ACCESS_TOKEN'
});

// Crear preferencia de pago
let preference = {
    items: [
        {
            title: 'El Reino de la Inteligencia Artificial',
            unit_price: 2500,
            quantity: 1,
        }
    ],
    back_urls: {
        success: "https://tudominio.com/success",
        failure: "https://tudominio.com/failure",
    }
};

mercadopago.preferences.create(preference)
    .then(response => {
        // response.body.init_point = URL de pago
    });
```

**Webhook para actualizar participantes:**
Cuando se confirma el pago, Mercado Pago llama a tu servidor y puedes agregar automáticamente al participante.

---

## 📊 TRACKING Y ANALYTICS

### Google Analytics

Agrega antes de `</head>` en todos los HTMLs:

```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-XXXXXXXXXX');
</script>
```

### Meta Pixel (Instagram/Facebook Ads)

```html
<!-- Meta Pixel Code -->
<script>
!function(f,b,e,v,n,t,s)
{if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];
s.parentNode.insertBefore(t,s)}(window, document,'script',
'https://connect.facebook.net/en_US/fbevents.js');
fbq('init', 'TU_PIXEL_ID');
fbq('track', 'PageView');
</script>
```

---

## 🛠️ SOLUCIÓN DE PROBLEMAS

### El contador de participantes muestra 0

**Problema:** No encuentra `participants.json`

**Solución:**
1. Verifica que `participants.json` esté en la misma carpeta que `index.html`
2. Abre la consola del navegador (F12) y busca errores
3. Asegúrate de que el JSON esté bien formateado (sin comas extra)

### Las imágenes no cargan

**Problema:** Ruta incorrecta

**Solución:**
1. Verifica que las imágenes estén en `images/`
2. Nombres sin espacios ni caracteres especiales
3. Usa rutas relativas: `images/libro.jpg` no `/images/libro.jpg`

### Los filtros no funcionan

**Problema:** JavaScript no carga

**Solución:**
1. Verifica que `script.js` esté en la misma carpeta
2. Abre consola (F12) y busca errores
3. Asegúrate de tener `<script src="script.js"></script>` antes de `</body>`

### La página de participantes está vacía

**Problema:** `participants.json` mal formateado

**Solución:**
1. Valida tu JSON en [jsonlint.com](https://jsonlint.com)
2. Asegúrate de tener estructura correcta:
```json
{
  "participants": [...],
  "raffle_date": "2025-03-31",
  "total_tickets": 2
}
```

---

## 📧 MANTENIMIENTO

### Tareas Diarias
- [ ] Revisar y responder DMs en Instagram
- [ ] Actualizar participantes nuevos
- [ ] Publicar contenido según calendario

### Tareas Semanales
- [ ] Verificar que el sitio esté funcionando
- [ ] Backup de `participants.json`
- [ ] Revisar analytics
- [ ] Planificar contenido próxima semana

### Tareas Mensuales
- [ ] Revisar ventas y proyecciones
- [ ] Ajustar estrategia de marketing
- [ ] Crear nuevos eBooks
- [ ] Actualizar documentos legales si es necesario

---

## 📞 SOPORTE

Si necesitas ayuda:

1. **Errores técnicos:** Revisa la consola del navegador (F12)
2. **Dudas de diseño:** Experimenta con `styles.css`
3. **Agregar funcionalidad:** Envía un mensaje detallando qué necesitas

---

## 📚 RECURSOS IMPORTANTES

### Documentos en `/docs`

1. **INSTAGRAM_STRATEGY.md**
   - Estrategia completa de redes sociales
   - Templates de posts, stories y reels
   - Calendario de contenido
   - Hashtags recomendados

2. **RECOMENDACIONES_ESCALAMIENTO.md**
   - Aspectos legales del sorteo
   - Plan de negocio 0 a $1M/mes
   - Mejoras técnicas prioritarias
   - Estrategias de marketing avanzadas
   - Proyecciones financieras

---

## ✅ CHECKLIST PRE-LANZAMIENTO

### Contenido
- [ ] Mínimo 4 eBooks listos con portadas
- [ ] Textos revisados sin errores
- [ ] Imágenes optimizadas
- [ ] Precios definidos

### Técnico
- [ ] Sitio funciona en móvil
- [ ] Todos los links funcionan
- [ ] Formulario de admin probado
- [ ] JSON de participantes inicializado

### Legal
- [ ] Términos del sorteo claros
- [ ] Disclaimer de contenido IA
- [ ] Política de privacidad básica

### Marketing
- [ ] Instagram creado
- [ ] Primeros 10 posts listos
- [ ] Hashtags investigados
- [ ] Plan de lanzamiento definido

---

## 🎉 ¡LISTO PARA LANZAR!

Tu sitio web está **100% funcional** y listo para recibir visitantes.

**Para empezar:**
1. Sube los archivos a un hosting
2. Personaliza los textos e imágenes
3. Agrega tus primeros 4-6 eBooks
4. Lanza en Instagram
5. ¡Empieza a vender!

---

**Creado con 🤖 Claude Code**
**Última actualización:** Enero 2025

¡Mucha suerte con Frodo eBooks! 🧙‍♂️✨
