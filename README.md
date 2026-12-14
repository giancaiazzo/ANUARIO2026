# El Salto que crece · Anuario 2026 de Quinto Elemento

## 1. Abrilo en tu PC

1. En Windows, hacé clic derecho sobre **Anuario-QE-2026.zip** y elegí **Extraer todo**.
2. Entrá a la carpeta que contiene este documento y hacé doble clic en **Abrir_Anuario.html**. Usá Chrome o Edge actualizado. Mantené la carpeta **anuario** al lado del archivo.
3. Para mostrarlo en una reunión, usá la tecla **F** para pantalla completa y las flechas para avanzar o retroceder. En el celular podés deslizar el dedo y hacer zoom con dos dedos.

El archivo local incluye los textos, los estilos, las fuentes y el lector. Carga las páginas y los dos videos desde la carpeta incluida. Para verlo así no hace falta instalar programas ni conectarse a internet.

La intro de Quinto Elemento se muestra cada vez que abrís el anuario, recargás la página o ingresás a una nota por enlace directo. Dura unos 4,5 segundos y podés saltearla con un toque. Si el sistema tiene activada la opción de reducir movimiento, aparece una presentación fija más breve. Al pasar de página el lector sigue sin interrupciones.

## 2. Prepará GitHub

Usá un repositorio privado nuevo para esta revisión. La primera subida deja el contenido editorial en tu PC. Cuando esté protegida la vista previa de Vercel, vas a subir el anuario a la rama **revision**. Así, si alguien abre el dominio de producción, verá únicamente el aviso “Esta edición es de acceso privado”.

1. Si te falta Git, instalá [Git para Windows](https://git-scm.com/downloads/win) y volvé a abrir la terminal.
2. Entrá a [GitHub](https://github.com/new) y creá **anuario-qe-revision** con visibilidad **Private**. Dejá sin marcar las opciones de README, licencia y .gitignore. Elegí **Create repository**.
3. En el Explorador de Windows, abrí la carpeta donde ves **Abrir_Anuario.html**, **vercel.json** y **preparar.cjs**. Escribí `powershell` en la barra de direcciones y presioná Enter.
4. Reemplazá **TU_USUARIO** por tu usuario real de GitHub. Si elegiste otro nombre de repositorio, copiá su dirección HTTPS en la línea de `git remote add`. Ejecutá los comandos uno por uno y completá el inicio de sesión en GitHub si te lo pide.

```powershell
git init -b main
git add .gitignore vercel.json preparar.cjs README.md
git commit -m "Preparar el aviso de acceso privado"
git remote add origin https://github.com/TU_USUARIO/anuario-qe-revision.git
git push -u origin main
```

Es normal que `git status` muestre **anuario/** y **Abrir_Anuario.html** como archivos sin seguimiento. Esperá hasta el paso 4 para agregarlos. Si Git pide tu identidad, configurá `git config user.name "Tu nombre"` y `git config user.email "Tu correo de GitHub"` dentro del proyecto y repetí desde el comando que falló.

## 3. Conectá Vercel y protegé la vista previa

1. Abrí [Vercel](https://vercel.com/new) e iniciá sesión con GitHub. En **Add New → Project** buscá **anuario-qe-revision** y pulsá **Import**. Si no aparece, autorizá a la integración de GitHub a acceder a ese repositorio privado.
2. Dejá **Root Directory** en la raíz del repositorio (`./`) y **Framework Preset** en **Other**. La rama de producción debe ser **main**. El archivo `vercel.json` ya define el comando de compilación `node preparar.cjs` y la carpeta de salida `salida`. No hace falta instalar dependencias, agregar claves ni vincular un dominio propio.
3. Hacé clic en **Deploy**. El primer despliegue de un proyecto de Vercel se considera de producción. Comprobá que veas únicamente **Esta edición es de acceso privado**. Es el resultado esperado.
4. Dentro de ese proyecto entrá en **Settings → Deployment Protection**. Activá o confirmá **Vercel Authentication** con **Standard Protection** y guardá los cambios. Antes de continuar, verificá que las vistas previas queden protegidas.

## 4. Subí el anuario para revisión

Volvé a la misma ventana de PowerShell. Ejecutá estos comandos una sola vez para crear la rama y subir el material.

```powershell
git switch -c revision
git add anuario Abrir_Anuario.html
git commit -m "Anuario 2026 con intro y paginas 1 a 9 para revision"
git push -u origin revision
```

En Vercel abrí **Deployments**. Esperá a que la fila de **revision** diga **Preview** y **Ready**. Abrila y revisá la intro, las páginas 8 y 9 y el video de Bisio. Para probar un enlace directo podés agregar `?nota=maria-eugenia-almiron` al final de la URL base de la vista previa antes de compartir.

## 5. Compartilo con los dueños

- Para limitar el acceso por persona, abrí **Share** en la vista previa e invitá a cada destinatario por correo. Con la protección activa, los invitados tienen que iniciar sesión en Vercel. El plan Hobby admite un colaborador externo a la vez.
- Si preferís que varios lo vean sin cuenta y aceptás que el enlace se pueda reenviar, elegí **Share → Anyone with the link → Copy Link**. Copiá el enlace desde ese botón. **Cualquiera que reciba ese enlace podrá ver la edición.** Para revocarlo, volvé a **Share** y restringí el acceso de nuevo a las personas autorizadas.
- Elegí **Branch Link** para que el mismo enlace muestre los próximos cambios de la rama. Un enlace de commit conserva una versión específica.
- Antes de enviarlo, comprobá en una ventana de incógnito que la URL normal de la vista previa pida acceso. Si elegiste un enlace compartible, probalo por separado. Al terminar la revisión, retirá las invitaciones o revocá el enlace.
- Mantené **main** como rama de producción. Evitá **Promote to Production** y no asignes el dominio oficial a esta vista previa. El encabezado `X-Robots-Tag` desalienta la indexación. El control de acceso lo da **Deployment Protection**.

## 6. Próximos cambios

En la rama **revision** editá la carpeta **anuario**. El orden de las páginas se define en `anuario/pages.js`. Los recursos de cada nota están en `anuario/media/pages` y las miniaturas en `anuario/media/small`. Los videos se guardan en `anuario/media`. Para actualizar el archivo de doble clic después de cambiar textos, estilos o código, usá [Node.js LTS](https://nodejs.org/) y ejecutá `node preparar.cjs --local`. Vercel lee directamente la carpeta **anuario** durante la compilación.

```powershell
git switch revision
node preparar.cjs --local
git add anuario Abrir_Anuario.html
git commit -m "Actualizar la edicion de revision"
git push
```

Cuando el nuevo despliegue figure como **Ready**, el enlace de la rama mostrará los cambios. Para recuperar el proyecto en otra PC, cloná directamente la rama de revisión.

```powershell
git clone --branch revision https://github.com/TU_USUARIO/anuario-qe-revision.git
```

## Si algo no se ve

- **Local.** Si el navegador restringe los archivos locales, abrí PowerShell en la carpeta del proyecto. Con Python 3 instalado, ejecutá `py -m http.server 4173 --bind 127.0.0.1 --directory anuario` y abrí [http://127.0.0.1:4173/](http://127.0.0.1:4173/). Cerrá el servidor con **Ctrl + C**. Para abrir el archivo directamente con doble clic usá siempre **Abrir_Anuario.html**.
- **Solo aparece el aviso.** Confirmá que abriste el despliegue de **revision** identificado como **Preview**. En **Settings → Environment Variables**, comprobá que esté habilitado el acceso a las variables de sistema y volvé a desplegar esa vista previa. El script copia el anuario únicamente cuando Vercel proporciona `VERCEL_ENV=preview`. No agregues esa variable a mano en producción. La carpeta **salida** se recrea en cada compilación.
- **Aparece una pantalla de acceso.** Revisá la dirección del invitado y volvé a **Share**. La URL genérica de producción solo contiene el aviso. Usá el enlace de la rama de revisión.

[Documentación de GitHub](https://docs.github.com/es/migrations/importing-source-code/using-the-command-line-to-import-source-code/adding-locally-hosted-code-to-github) · [Entornos de Vercel](https://vercel.com/docs/deployments/environments) · [Protección de accesos](https://vercel.com/docs/deployment-protection) · [Compartir una vista previa](https://vercel.com/docs/deployments/sharing-deployments)
