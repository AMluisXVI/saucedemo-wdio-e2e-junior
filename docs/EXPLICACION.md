# Guía para explicar el proyecto

Esta guía sirve para preparar la presentación del proyecto: qué se usó, por qué, dónde está en el código y qué responder a las preguntas más comunes.

## 1. El proyecto en una frase

Pruebas automáticas de punta a punta (E2E) de la tienda [saucedemo.com](https://www.saucedemo.com/), escritas en **BDD con Cucumber** y ejecutadas con **WebdriverIO** en **Chrome, Firefox y Edge** a la vez, con informe **Allure** y CI en **GitHub Actions**.

## 2. Herramientas usadas

| Herramienta | Para qué sirve | Dónde está |
|---|---|---|
| **Node.js + JavaScript (ES modules)** | Lenguaje y entorno de ejecución. `"type": "module"` permite usar `import` / `export`. | `package.json` |
| **WebdriverIO 10** | Controla los navegadores con el protocolo WebDriver: abre páginas, busca elementos, hace clic, escribe. Descarga solo los drivers (chromedriver, geckodriver, msedgedriver). | `wdio.conf.js` |
| **Cucumber** (`@wdio/cucumber-framework`) | Permite escribir las pruebas en lenguaje natural (Gherkin) con Given / When / Then. | `features/` |
| **expect de WebdriverIO** | Aserciones que **esperan solas** a que se cumplan (hasta 10 s). | `features/step-definitions/` |
| **Spec reporter** | Muestra en la terminal cada paso con ✓ o ✖. | `wdio.conf.js` → `reporters` |
| **Allure** | Informe web con cada escenario, cada paso, cada navegador y la captura de un paso que falló. | `npm run report` |
| **ESLint** | Revisa estilo y errores comunes del código. | `eslint.config.js`, `npm run lint` |
| **cross-env** | Permite poner variables de entorno en los scripts y que funcionen igual en Windows, Mac y Linux. | `package.json` → `scripts` |
| **GitHub Actions** | Ejecuta lint y pruebas en los 3 navegadores en cada push y pull request. | `.github/workflows/e2e.yml` |

## 3. Cómo está organizado

```
features/*.feature          ← QUÉ se prueba (Gherkin, lo lee cualquiera)
features/step-definitions/  ← CÓMO se prueba cada frase (código + aserciones)
pages/*.page.js             ← DÓNDE están los elementos (localizadores) y acciones de cada página
wdio.conf.js                ← CON QUÉ se prueba (navegadores, tiempos, hooks, informes)
config/settings.js          ← los valores que se pueden cambiar (URL, contraseña, navegadores, tiempos)
```

Cada capa tiene una sola responsabilidad. Si cambia el diseño de la página, solo se tocan los page objects. Si cambia una regla de negocio, solo el `.feature` y su paso.

## 4. Criterio por criterio (rúbrica)

### 4.1 Herramienta de automatización: driver bien configurado

En `wdio.conf.js`, con los valores tomados de `config/settings.js`:

- **`capabilities`**: una por navegador. Se eligen con la variable `BROWSERS` (por defecto los tres).
- **`HEADLESS=true`**: corre sin abrir ventanas (lo usa la CI).
- **`baseUrl`**: así los pasos usan `browser.url('/')` y no repiten la dirección.
- **`waitforTimeout: 10000`**: tiempo máximo que se espera un elemento.
- **Sin reintentos de escenarios**: si una prueba falla, se ve. Un reintento automático escondería fallos intermitentes. (WebdriverIO ya reintenta por defecto 3 veces la conexión con el driver.)
- **`maxInstances: 6`**: 2 features × 3 navegadores corren en paralelo.
- **Hooks**:
  - `onPrepare`: borra los resultados anteriores de Allure.
  - `afterStep`: si un paso falla, toma una captura de pantalla.
  - `afterScenario`: borra cookies y `localStorage`, para que cada escenario empiece desde cero.
- **Validación**: si en `BROWSERS` hay un nombre que no existe, se para enseguida con un mensaje claro.
- **Chrome y Edge**: se desactiva el aviso de "contraseña filtrada", que puede tapar la página.

### 4.2 Navegadores: Chrome, Firefox y Edge

- `npm test` corre en los tres en paralelo.
- `npm run test:chrome`, `test:firefox` y `test:edge` corren en uno solo.
- En GitHub Actions hay una **matriz** con los tres navegadores, así se demuestra que funciona en todos, no solo en mi máquina.

### 4.3 Localizadores: eficientes y mantenibles

- **Todos** usan el atributo `data-test`, por ejemplo `$('[data-test="login-button"]')`.
- **Por qué `data-test`**: la tienda lo pone a propósito para las pruebas. No cambia si cambian los estilos (clases CSS) o el texto, y es único. Es más estable que XPath o que las clases.
- **Están todos en los page objects**: si un localizador cambia, se corrige en un solo lugar.
- **Son getters** (`get username() {...}`): el elemento se busca en el momento de usarlo, así nunca se usa un elemento viejo de una página anterior.
- **Localizador dinámico**: `addToCartButton(productName)` construye `add-to-cart-sauce-labs-backpack` a partir del nombre, así sirve para cualquier producto.
- **Strict selectors de WebdriverIO 10**: si un `$()` encuentra más de un elemento, la prueba falla. Eso obliga a que cada localizador sea único.

### 4.4 Enfoque: BDD con Given / When / Then

- **Feature**: describe la funcionalidad con el formato *As a / I want / So that*.
- **Background**: pasos que se repiten antes de cada escenario (abrir el login, o iniciar sesión).
- **Given**: precondición. **When**: acción. **Then**: resultado esperado.
- **Scenario Outline + Examples**: el mismo escenario con varias filas de datos (*data-driven*). Así se prueban 4 errores de login y 3 errores del formulario sin repetir código.
- **Tags** (`@login`, `@checkout`, `@smoke`): permiten correr solo una parte, por ejemplo `npm run test:smoke`.
- Los pasos se escriben en inglés y son reutilizables: `{string}` toma el texto entre comillas como parámetro.

Escenarios:

| Feature | Escenario | Tipo |
|---|---|---|
| Login | A standard user logs in | positivo |
| Login | A locked out user is rejected | negativo |
| Login | Login is rejected (wrong password, empty username, empty password) | 3 negativos |
| Checkout | Adding a product updates the cart badge | positivo |
| Checkout | The cart shows the added product and its price | positivo |
| Checkout | The order overview shows the item total | positivo |
| Checkout | A customer finishes the order | positivo |
| Checkout | Checkout form shows an error (first name, last name, postal code) | 3 negativos |

En total son 12 escenarios por navegador. Cada escenario prueba **una sola regla** (un When y su Then), así cuando falla se sabe enseguida qué se rompió. Para llegar rápido al punto de partida, los Given reutilizan pasos (por ejemplo *I am on the order overview with ...* añade el producto, abre el carrito y llena el formulario).

### 4.5 Aserciones y manejo de errores

Las aserciones están en los pasos **Then**. Usan el `expect` de WebdriverIO, que **reintenta hasta 10 s**, por eso no hay `pause()`.

| Qué se comprueba | Ejemplo |
|---|---|
| Texto exacto | `toHaveText('Thank you for your order!')` |
| URL de cada pantalla | `toHaveUrl(expect.stringContaining('/cart.html'))` |
| Visibilidad | `toBeDisplayed()` del mensaje de error |
| Que algo **no** exista | `not.toBeExisting()`: el contador desaparece con el carrito vacío |
| Cantidad de elementos | `toBeElementsArrayOfSize(1)`: hay un solo producto en el carrito |
| Precio y total | `$29.99` y `Item total: $29.99` |
| Mensajes de error exactos | `Epic sadface: Sorry, this user has been locked out.` |

Manejo de errores:

- **Casos negativos**: 7 escenarios comprueban que la tienda muestra el error correcto y no deja avanzar.
- **Mensajes claros al fallar**: cada aserción clave lleva un mensaje propio (`{ message: '...' }`) que explica la regla de negocio, y después WebdriverIO muestra *Expected* y *Received*. Por ejemplo:

  ```
  Error: The order confirmation message is wrong
  Expected: "Thank you for your order!"
  Received: "Thanks!"
  ```
- **Captura de pantalla** del paso que falló, adjunta en Allure.
- **Pasos sin definir o duplicados**: un paso sin definir falla por defecto en Cucumber, y `failAmbiguousDefinitions` hace fallar uno definido dos veces, en vez de saltarlo en silencio.
- **Sin reintentos de escenarios**: un fallo intermitente se ve y se corrige, no se esconde.
- **Estado limpio** entre escenarios: ningún escenario depende de otro.

### 4.6 Calidad del código

- Comentarios y JSDoc en todos los archivos (en español).
- ESLint sin errores (`npm run lint`).
- README con escenarios, estructura, comandos y variables.
- CI que corre lint y pruebas en cada cambio.

### 4.7 Sin valores fijos (hardcoding)

- **`config/settings.js`** reúne la URL, la contraseña, los navegadores, el modo headless, los tags, los tiempos, el tamaño de ventana y la carpeta de Allure. Cada valor se puede cambiar con una variable de entorno (`BASE_URL`, `SAUCE_PASSWORD`, `WAIT_TIMEOUT`...) sin tocar el código.
- **La contraseña válida no está en los `.feature`**: el paso "with the valid password" la toma de la configuración. En los `.feature` solo quedan contraseñas incorrectas o vacías, que son parte del caso de prueba.
- **Las rutas de las páginas** (`/cart.html`...) están en cada page object (`CartPage.path`), no repetidas en los pasos.
- **Los datos de prueba sí están en los `.feature`** (producto, precio, nombres, mensajes): en BDD esos valores son la especificación, y se leen en las tablas *Examples*.

## 5. Qué pasa cuando ejecuto `npm test`

1. WebdriverIO lee `wdio.conf.js` y decide los navegadores (por defecto los tres).
2. `onPrepare` borra los resultados anteriores.
3. Abre en paralelo una sesión por cada `.feature` y cada navegador (6 sesiones), y descarga el driver si hace falta.
4. Cucumber lee cada `.feature` y, frase por frase, busca su step definition.
5. Cada paso usa los page objects para encontrar elementos y actuar. Los Then comprueban el resultado.
6. Si un paso falla, se toma una captura de pantalla. Al final de cada escenario se limpian las cookies y el `localStorage`.
7. Se ve el resultado en la terminal, y `npm run report` abre el informe Allure.

## 6. Demo sugerida (5 minutos)

1. Mostrar `features/login.feature`: se lee como una especificación.
2. Mostrar el paso `I should see the login error` y el page object `login.page.js` (localizadores `data-test`).
3. Ejecutar `npm run test:chrome` (o `npm test` para los tres).
4. Abrir `npm run report` y enseñar un escenario por navegador.
5. Opcional: cambiar el texto esperado en un `.feature`, ejecutar y enseñar el error y la captura en Allure.
6. Mostrar el pull request en GitHub con los tres navegadores en verde.

## 7. Preguntas probables

**¿Por qué Cucumber y no solo Mocha?**
Porque BDD separa el *qué* (el `.feature`, entendible por negocio y QA) del *cómo* (el código). Además los Scenario Outline dan pruebas *data-driven* sin repetir código.

**¿Por qué `data-test` y no XPath o clases?**
Es un atributo pensado para pruebas: es estable y único, y no cambia con el diseño. Además es más rápido y legible que XPath.

**¿Qué es un page object y por qué lo usaste?**
Es una clase por página que guarda sus localizadores y acciones. Si la página cambia, solo se corrige un archivo. Los pasos quedan cortos y legibles.

**¿Cómo evitas esperas fijas (`pause`)?**
WebdriverIO espera solo antes de cada acción, y `expect` reintenta hasta `waitforTimeout`. No hay ni un `pause()` en el proyecto.

**¿Cómo corren en paralelo?**
Con `maxInstances` y una capability por navegador. Cada `.feature` corre en su propia sesión.

**¿Cómo eliges navegador o modo headless?**
Con las variables `BROWSERS`, `HEADLESS` y `TAGS`, o con los scripts `npm run test:chrome`, `test:headless` y `test:smoke`.

**¿Qué pasa si falla una prueba?**
La terminal muestra lo esperado y lo recibido, Allure guarda la captura del paso, y el proceso termina con código de error, así la CI se pone en rojo.

**¿Cómo sabes que funciona en los tres navegadores?**
Por el workflow de GitHub Actions: un job por navegador, todos en verde.

**¿Cómo evitas el hardcoding?**
Todo lo configurable está en `config/settings.js` con variables de entorno, las rutas están en los page objects y la contraseña válida no aparece en los escenarios.

**¿Por qué limpias cookies y `localStorage` después de cada escenario?**
Saucedemo guarda el carrito en `localStorage`. Sin limpiarlo, un escenario heredaría productos del anterior y el contador del carrito sería incorrecto.

## 8. Glosario rápido

- **E2E**: prueba de punta a punta, como lo haría un usuario real en el navegador.
- **WebDriver**: estándar W3C para controlar navegadores. Cada navegador tiene su driver.
- **Capability**: la configuración de un navegador (nombre, opciones, headless).
- **Headless**: navegador sin ventana visible.
- **Gherkin**: el lenguaje de los `.feature` (Feature, Scenario, Given, When, Then).
- **Step definition**: el código que se ejecuta para cada frase de Gherkin.
- **Hook**: función que WebdriverIO llama en un momento fijo (antes de empezar, después de cada paso...).
- **Aserción**: comprobación que hace pasar o fallar la prueba (`expect`).
- **CI**: integración continua, las pruebas corren solas en cada cambio.
