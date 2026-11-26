
# DEVELOPMENT LOG — Rick and Morty Explorer

## 1. Información general

- Proyecto: UI Component Library — Angular + TypeScript.
- Cargo: Aprendiz / Practicante Frontend Developer.
- Inicio del desarrollo: 24 de noviembre de 2026.
- Fecha de esta bitácora: 26 de noviembre de 2026.
- Editor: Visual Studio Code.
- Sistema operativo: Windows.
- Terminal: PowerShell.
- Control de versiones: Git.
- Herramienta de asistencia con IA: ChatGPT.

## 2. Objetivo del desarrollo

El objetivo fue desarrollar una librería de componentes Angular
reutilizables y una aplicación demostrativa que permitiera
consultar los recursos de la API de Rick and Morty.

Durante el desarrollo busqué comprender la estructura de un
Angular Workspace, la comunicación entre componentes, el uso
de Signals, el consumo de servicios HTTP y la aplicación de
buenas prácticas de TypeScript.

El proyecto se desarrolló de manera incremental, verificando
el funcionamiento de cada componente antes de avanzar hacia
la siguiente etapa.

## 3. Metodología de trabajo

El proceso de desarrollo se organizó mediante pequeñas etapas
de implementación y validación, con asistencia frecuente
de inteligencia artificial.

El flujo de trabajo utilizado fue:

1. Revisar los requisitos de la prueba técnica.
2. Identificar la funcionalidad que debía implementarse.
3. Consultar conceptos y alternativas de implementación.
4. Incorporar las propuestas de código al proyecto.
5. Revisar su estructura y funcionamiento.
6. Compilar los proyectos.
7. Realizar pruebas funcionales.
8. Corregir los errores encontrados.
9. Registrar los cambios mediante Git.

Se utilizaron commits descriptivos siguiendo la convención
Conventional Commits para mantener un historial organizado.

## 4. Configuración del entorno

### 4.1 Herramientas utilizadas

| Herramienta | Versión |
|---|---|
| Node.js | 24.21.0 |
| npm | 11.19.0 |
| Angular CLI | 21.2.31 |
| Angular | 21.2.26 |
| TypeScript | 5.9.3 |
| Tailwind CSS | 3.4.19 |
| RxJS | 7.8.2 |
| Vitest | 4.1.12 |
| Git | 2.56.1.windows.1 |

### 4.2 Creación del workspace

Se creó un Angular Workspace sin una aplicación inicial,
utilizando la configuración estricta de TypeScript.

```bash
npx @angular/cli@21 new prueba-tecnica-frontend --no-create-application --directory . --strict --package-manager npm
```

Posteriormente, se generaron dos proyectos internos:

- ui-lib: librería de componentes reutilizables.
- demo-app: aplicación demostrativa.

Esta separación permite desarrollar y compilar la librería
de forma independiente de la aplicación consumidora.

### 4.3 Configuración de Git

Durante la creación inicial del workspace se presentó un
error relacionado con la ausencia de Git en el sistema.

Se instaló Git mediante Windows Package Manager, se reinició
Visual Studio Code y se verificó su disponibilidad.

Posteriormente, se inicializó el repositorio y se registró
la configuración inicial del proyecto.

Primer commit:

```text
chore: initialize angular workspace
```

### 4.4 Configuración de Tailwind CSS

Se instaló Tailwind CSS versión 3 para respetar los requisitos
de la prueba técnica.

Se verificó que la versión instalada correspondiera a la
rama 3.x y que las clases utilizadas por los componentes
de la librería fueran procesadas por la aplicación.

## 5. Etapas de implementación

### 5.1 Desarrollo de Button

Se implementó un componente reutilizable con:

- Variantes primary, secondary y danger.
- Tamaños sm, md y lg.
- Estado disabled.
- Estado loading.
- Spinner de carga.
- Evento clicked.

Se utilizó computed() para calcular las clases visuales
según la variante y el tamaño seleccionado.

También se incorporó una validación dentro del método
onClick() para impedir la emisión del evento cuando el
componente está deshabilitado o cargando.

Esta validación complementa el atributo disabled del
elemento HTML.

### 5.2 Desarrollo de Card

Se implementó un contenedor reutilizable con título,
subtítulo opcional y tres variantes de elevación.

Se utilizó ng-content para permitir que el componente
consumidor proyectara contenido personalizado.

Esta decisión permitió reutilizar Card en los indicadores
de la aplicación, los filtros y los modales.

El encabezado incorpora un botón nativo que emite
headerClicked.

### 5.3 Desarrollo de Select

Se implementó un selector reutilizable utilizando:

- input() para recibir las opciones y configuraciones.
- model() para administrar el valor seleccionado.
- output() para emitir el objeto SelectOption completo.

El componente utiliza un elemento select nativo para
aprovechar su comportamiento estándar.

Se incorporaron estados de carga y deshabilitación,
así como identificadores únicos para asociar las
etiquetas con los controles correspondientes.

### 5.4 Desarrollo de Table

Se implementó una tabla genérica mediante TypeScript.

```typescript
export class Table<T extends object>
```

La tabla recibe las columnas y los registros desde
el componente consumidor.

Se decidió no incorporar lógica específica de personajes,
episodios o ubicaciones dentro de la librería.

Las acciones se comunican mediante un evento tipado:

```typescript
interface TableAction<T> {
  action: 'view' | 'delete';
  row: T;
}
```

Se implementaron tres estados adicionales:

- Loading: cinco filas skeleton.
- Empty: mensaje de ausencia de resultados.
- Error: mensaje visible de error.

La tabla puede reutilizarse con estructuras de datos
diferentes a las utilizadas en Rick and Morty Explorer.

### 5.5 Integración con la API

Se definieron interfaces para representar los recursos:

- Character.
- Episode.
- Location.
- ApiResponse<T>.

Posteriormente, se creó el servicio RickAndMorty para
centralizar las peticiones HTTP y administrar el estado.

El servicio utiliza cinco Signals principales:

- resource.
- status.
- records.
- loading.
- error.

La aplicación no realiza peticiones HTTP directamente
desde sus componentes de interfaz.

### 5.6 Filtros y columnas dinámicas

Se implementó un selector para cambiar entre personajes,
episodios y ubicaciones.

Las columnas de la tabla se calculan mediante computed(),
dependiendo del recurso seleccionado.

El filtro de estado realiza nuevas consultas HTTP
utilizando el parámetro status.

Como este parámetro corresponde al recurso de personajes,
se decidió deshabilitar el filtro cuando se seleccionan
episodios o ubicaciones.

También se incorporó la opción Todos los estados para
permitir el restablecimiento manual del filtro.

### 5.7 Modales de detalles

Se implementó un modal utilizando el componente Card
y la proyección de contenido.

El contenido cambia según el tipo de recurso seleccionado.

Inicialmente, algunos campos relacionados se mostraban
únicamente como cantidades o nombres.

Posteriormente, se amplió el contenido para incluir:

- URLs de origen y ubicación.
- Listas de episodios de cada personaje.
- Listas de personajes de cada episodio.
- Listas de residentes de cada ubicación.

Se utilizaron elementos details y summary para mostrar
las listas extensas de forma desplegable.

Esta modificación permitió representar todos los campos
de los registros sin sobrecargar visualmente el modal.

### 5.8 Eliminación local

Aunque la eliminación efectiva del registro era opcional
en la prueba técnica, se decidió implementarla.

Antes de eliminar un registro, la aplicación solicita
confirmación mediante un modal.

La eliminación modifica únicamente el Signal records.

No se realizan peticiones HTTP DELETE.

Los registros originales pueden recuperarse al realizar
una nueva consulta.

### 5.9 Diseño visual

Se implementó una interfaz oscura utilizando tonos
azules, grises y verdes.

El diseño incluye:

- Encabezado principal.
- Indicadores del estado de las consultas.
- Tarjeta de filtros.
- Tabla de resultados.
- Modales de detalles y confirmación.
- Pie de página.

Se utilizaron clases responsivas de Tailwind CSS para
adaptar la distribución de los elementos a diferentes
tamaños de pantalla.

## 6. Uso de inteligencia artificial

### 6.1 Herramienta utilizada y nivel de participación

Durante el desarrollo de esta prueba técnica utilicé
ChatGPT como herramienta principal de asistencia técnica
y aprendizaje.

Debido a que necesitaba reforzar mis conocimientos de
Angular y TypeScript, seguí una metodología de desarrollo
guiado por inteligencia artificial.

La participación de ChatGPT fue significativa y estuvo
presente durante prácticamente todas las etapas del
proyecto, incluyendo:

- Interpretación de los requisitos.
- Planificación del desarrollo.
- Configuración del entorno.
- Generación de código.
- Implementación de componentes.
- Integración con la API.
- Diseño de la interfaz.
- Resolución de errores.
- Pruebas automatizadas.
- Elaboración de la documentación.

Una parte considerable del código fuente fue generada
mediante propuestas de inteligencia artificial, incluyendo
implementaciones completas de componentes, servicios
y pruebas automatizadas.

Mi participación consistió en incorporar estas propuestas
al entorno de desarrollo, ejecutar los comandos
correspondientes, revisar las explicaciones técnicas,
realizar pruebas funcionales, identificar y reportar
errores, aplicar correcciones y gestionar el control
de versiones.

Las propuestas no se consideraron automáticamente
correctas. Durante el desarrollo se encontraron errores
y limitaciones que requirieron modificaciones y
validaciones adicionales.

Reconozco que mi nivel de autonomía con Angular todavía
se encuentra en desarrollo y que necesité asistencia
frecuente para completar la implementación.

El proyecto representa un proceso de aprendizaje práctico
y desarrollo asistido por inteligencia artificial,
no una implementación realizada completamente de manera
independiente.

Los resultados de compilación y pruebas demuestran
el funcionamiento de la implementación, pero no implican
por sí mismos un dominio individual completo de todas
las tecnologías utilizadas.

Mi objetivo es continuar reforzando los conocimientos
trabajados para desarrollar soluciones similares con
mayor autonomía en el futuro.

### 6.2 Registro de prompts

Los siguientes prompts son reconstrucciones resumidas
de las consultas realizadas durante el desarrollo.

No corresponden necesariamente a transcripciones
literales de los mensajes originales ni constituyen
un registro exhaustivo de todas las consultas.

Se presentan agrupados por etapa para documentar
el propósito de las consultas, las propuestas
incorporadas y las modificaciones realizadas.

### Prompt 01 — Interpretación de la prueba técnica

Solicitud reconstruida:

> Ayúdame a comprender los requisitos de esta prueba
> técnica frontend y organizar el desarrollo paso a paso.

Propuesta aceptada:

- Dividir el desarrollo en etapas.
- Crear primero el workspace.
- Implementar la librería antes de integrar la API.
- Validar cada componente individualmente.

Justificación:

El desarrollo incremental facilita la identificación
de errores y permite verificar cada responsabilidad
antes de integrar el sistema completo.

Modificaciones:

Se amplió el plan con etapas de pruebas automatizadas,
documentación y verificación final.

### Prompt 02 — Configuración del entorno

Solicitud reconstruida:

> Explícame cómo configurar Angular, crear el workspace
> y organizar los proyectos ui-lib y demo-app.

Propuesta aceptada:

- Angular Workspace con dos proyectos.
- TypeScript en modo estricto.
- Angular CLI local mediante npx.
- Uso de Git desde el inicio.

Justificación:

La estructura responde a los requisitos técnicos y
permite mantener una separación entre la librería
y la aplicación.

Modificaciones:

Fue necesario instalar Git después de detectar
que no estaba disponible en el sistema.

### Prompt 03 — Configuración de Tailwind CSS

Solicitud reconstruida:

> Ayúdame a instalar y configurar Tailwind CSS versión 3
> para la librería y la aplicación Angular.

Propuesta aceptada:

- Utilizar Tailwind CSS 3.x.
- Configurar el procesamiento de las clases utilizadas
  por los componentes.
- Verificar visualmente los estilos.

Justificación:

Tailwind CSS v3 era un requisito explícito de la prueba.

Modificaciones:

Se revisaron las advertencias del editor relacionadas
con las directivas de Tailwind y se ajustó el modo
de lenguaje del archivo CSS en Visual Studio Code.

### Prompt 04 — Implementación de Button

Solicitud reconstruida:

> Ayúdame a crear un botón reutilizable con variantes,
> tamaños, loading, disabled y un evento clicked.

Propuesta aceptada:

- Signal inputs.
- Output tipado como void.
- computed() para calcular clases.
- Spinner y bloqueo de interacciones.

Justificación:

La implementación permite configurar el componente
sin modificar su código interno.

Modificaciones:

Se revisó la conservación de computed() y standalone
durante una modificación posterior de la documentación
JSDoc.

### Prompt 05 — Implementación de Card

Solicitud reconstruida:

> Explícame cómo crear una tarjeta reutilizable con
> título, subtítulo, elevación y proyección de contenido.

Propuesta aceptada:

- input() para las configuraciones.
- output() para headerClicked.
- ng-content para proyectar contenido.
- computed() para las variantes de elevación.

Justificación:

La proyección de contenido permite reutilizar Card
en diferentes contextos de la aplicación.

Modificaciones:

El componente se reutilizó posteriormente dentro
de los modales y las secciones principales.

### Prompt 06 — Implementación de Select

Solicitud reconstruida:

> Ayúdame a implementar un selector reutilizable
> utilizando input(), output() y model().

Propuesta aceptada:

- Interfaz SelectOption.
- Enlace bidireccional mediante model().
- Evento selectionChange con la opción completa.
- Estados loading y disabled.

Justificación:

El componente mantiene un contrato tipado y permite
que el consumidor gestione la lógica de negocio.

Modificaciones:

Se añadieron identificadores únicos y asociaciones
entre label y select para mejorar la accesibilidad.

### Prompt 07 — Implementación de Table

Solicitud reconstruida:

> Ayúdame a desarrollar una tabla genérica que reciba
> columnas y registros y emita acciones de ver y eliminar.

Propuesta aceptada:

- Genéricos de TypeScript.
- Interfaces TableColumn y TableAction.
- Skeleton loading.
- Estados de error y ausencia de resultados.

Justificación:

Una tabla genérica evita acoplar la librería a las
estructuras específicas de la API.

Modificaciones:

Se corrigió la importación del componente dentro
del arreglo imports de App.

También se ajustaron las pruebas generadas inicialmente
para proporcionar un tipo concreto al componente genérico.

### Prompt 08 — Servicio HTTP y Signals

Solicitud reconstruida:

> Ayúdame a consumir la API de Rick and Morty utilizando
> un servicio Angular, interfaces y Signals.

Propuesta aceptada:

- HttpClient para las consultas.
- Interfaces para los tres recursos.
- Signals para administrar el estado.
- HttpParams para enviar los filtros.
- Subscription para gestionar la petición activa.

Justificación:

Centralizar las peticiones y el estado evita distribuir
la lógica HTTP entre los componentes de interfaz.

Modificaciones:

Se incorporó la cancelación de peticiones anteriores
y se verificó el restablecimiento del filtro al cambiar
de recurso.

### Prompt 09 — Modales dinámicos

Solicitud reconstruida:

> Ayúdame a mostrar los detalles del registro seleccionado
> utilizando un modal y el componente Card.

Propuesta aceptada:

- Signal para almacenar el registro seleccionado.
- Renderizado condicional mediante @if.
- Contenido diferente según el tipo de recurso.
- Botón para cerrar el modal.

Justificación:

La aplicación puede mostrar información específica
sin modificar la tabla genérica.

Modificaciones:

Se amplió la propuesta inicial para mostrar las URLs
y los elementos completos de las listas relacionadas.

Mostrar únicamente las cantidades no representaba
todos los campos disponibles del registro.

### Prompt 10 — Eliminación con confirmación

Solicitud reconstruida:

> Ayúdame a implementar una confirmación antes de
> eliminar un registro de la tabla.

Propuesta aceptada:

- Signal para almacenar el registro pendiente.
- Modal de confirmación.
- Métodos para cancelar y confirmar.
- Actualización local mediante filter().

Justificación:

La confirmación evita eliminaciones accidentales y
permite demostrar el uso del evento actionTriggered.

Modificaciones:

Se mantuvo la eliminación exclusivamente en el estado
local, sin intentar modificar la API externa.

### Prompt 11 — Diseño y accesibilidad

Solicitud reconstruida:

> Ayúdame a mejorar el diseño de la aplicación y revisar
> su comportamiento en diferentes tamaños de pantalla.

Propuesta aceptada:

- Temática oscura.
- Colores verdes como acento.
- Distribución responsiva.
- Indicadores de estado.
- Estilos de foco y deshabilitación.

Justificación:

El diseño debía mantener una identidad visual coherente
y proporcionar retroalimentación durante las consultas.

Modificaciones:

Se corrigieron advertencias de accesibilidad relacionadas
con los identificadores de los selectores.

### Prompt 12 — Revisión técnica

Solicitud reconstruida:

> Ayúdame a revisar que el proyecto cumpla los requisitos
> de Angular, TypeScript, Signals y documentación JSDoc.

Propuesta aceptada:

- Verificar las versiones instaladas.
- Revisar strict y strictTemplates.
- Buscar usos del tipo any.
- Comprobar standalone y OnPush.
- Revisar public-api.ts.
- Documentar los contratos públicos.

Justificación:

La revisión permite detectar incumplimientos técnicos
que podrían pasar desapercibidos durante las pruebas
visuales.

Modificaciones:

Se eliminó el componente predeterminado generado por
Angular CLI porque no era utilizado por la aplicación
ni formaba parte de los cuatro componentes solicitados.

### Prompt 13 — Pruebas unitarias de componentes

Solicitud reconstruida:

> Ayúdame a implementar pruebas unitarias con Vitest
> para Button, Card, Select y Table.

Propuesta aceptada:

- Angular TestBed.
- ComponentFixture.
- Simulación de eventos HTML.
- Espías mediante vi.fn().
- Validación de inputs, outputs y estados.

Justificación:

Las pruebas permiten verificar comportamientos
individuales de manera reproducible.

Modificaciones:

Se corrigió la prueba inicial de Table para incluir
un tipo genérico concreto.

También se corrigieron una importación y una conversión
de tipos incorrectas en una propuesta de prueba de Card.

Resultado:

37 pruebas aprobadas.

### Prompt 14 — Pruebas del servicio HTTP

Solicitud reconstruida:

> Ayúdame a probar el servicio RickAndMorty sin realizar
> peticiones reales a la API.

Propuesta aceptada:

- provideHttpClient().
- provideHttpClientTesting().
- HttpTestingController.
- Respuestas simuladas mediante flush().
- Verificación de peticiones pendientes.

Justificación:

Las pruebas del servicio deben ser independientes
de la disponibilidad de la API externa.

Modificaciones:

Se construyeron datos simulados respetando las
interfaces Character, Episode y Location.

Resultado:

15 pruebas aprobadas.

### Prompt 15 — Pruebas de integración de App

Solicitud reconstruida:

> Ayúdame a comprobar la integración de los componentes,
> el servicio HTTP, los filtros y los modales.

Propuesta aceptada:

- Utilizar el servicio real RickAndMorty.
- Sustituir únicamente el backend HTTP.
- Simular cambios en los selectores.
- Simular clics sobre los botones.
- Verificar los registros renderizados.

Justificación:

Esta estrategia permite comprobar la comunicación
entre los componentes y el servicio sin depender
de respuestas HTTP reales.

Modificaciones:

Se reemplazaron las pruebas iniciales generadas por
Angular CLI por pruebas adaptadas al comportamiento
real de la aplicación.

Resultado:

14 pruebas aprobadas.

### Prompt 16 — Documentación del proyecto

Solicitud reconstruida:

> Ayúdame a preparar el README y la bitácora de desarrollo
> según los requisitos de la prueba técnica.

Propuesta aceptada:

- Documentar la arquitectura.
- Explicar la instalación y ejecución.
- Crear tablas de API de los componentes.
- Incluir ejemplos de uso.
- Registrar decisiones, pruebas y limitaciones.

Justificación:

La documentación permite que otra persona pueda
comprender y ejecutar el proyecto sin asistencia.

Modificaciones:

Se incorporaron las versiones, los resultados de
compilación y las cantidades de pruebas obtenidas
durante las ejecuciones reales.

Se identificaron los prompts reconstruidos para no
presentarlos como transcripciones textuales.

### Prompt 17 — Transparencia sobre el uso de IA

Solicitud original:

> sobre la transparencia en el uso de la IA crees que
> esta bien ya que dependi de tus respuestas durante
> todo el proyecto

Propuesta aceptada:

- Reconocer el nivel significativo de asistencia.
- Diferenciar la generación de código de su validación.
- No presentar el proyecto como una implementación
  completamente independiente.
- Reconocer los conocimientos que todavía necesitan
  fortalecerse.

Justificación:

Consideré importante que la documentación reflejara
el nivel real de participación de la inteligencia
artificial durante el desarrollo.

Modificaciones:

Se reemplazó el apartado 6.1 de esta bitácora por una
declaración más explícita sobre la dependencia de IA.

También se ajustó la conclusión para distinguir
los resultados técnicos del proyecto de mi nivel
actual de autonomía como desarrollador.

Como actividad posterior a la entrega, se planteó
una metodología de estudio basada en ejercicios
independientes, revisión del código y simulaciones
de entrevistas técnicas.

### 6.3 Propuestas modificadas o descartadas

Durante el desarrollo no todas las propuestas iniciales
se conservaron sin cambios.

| Propuesta inicial | Decisión | Motivo |
|---|---|---|
| Utilizar el placeholder para representar todos los estados | Modificada | No permitía restablecer correctamente el filtro |
| Mostrar únicamente cantidades de recursos relacionados | Modificada | No representaba todos los campos disponibles |
| Mantener el componente predeterminado de la librería | Descartada | No era utilizado ni formaba parte del contrato solicitado |
| Conservar las pruebas básicas generadas por Angular CLI | Reemplazada | No cubrían el comportamiento real de los componentes |
| Utilizar una conversión de tipos incorrecta en Card.spec.ts | Corregida | Generaba errores de TypeScript |
| Ejecutar las pruebas de App sin un backend HTTP simulado | Modificada | Introducía una posible dependencia de la API externa |
| Describir la IA únicamente como asistencia técnica | Ampliada | Era necesario reconocer el nivel real de dependencia |

Estas modificaciones se realizaron durante un proceso
de revisión asistida, compilación y validación.

## 7. Retos encontrados y soluciones

### Reto 01 — Git no disponible

Problema:

La creación inicial del workspace presentó un error
relacionado con la ejecución de Git.

Solución:

Se instaló Git, se reinició Visual Studio Code y se
inicializó manualmente el repositorio.

Aprendizaje:

Las herramientas externas deben estar instaladas y
disponibles en el entorno antes de ejecutar comandos
que dependen de ellas.

### Reto 02 — Componente no reconocido por Angular

Problema:

Angular presentó el error NG8001 al utilizar ui-table
dentro de la aplicación.

Causa:

El componente estaba importado en TypeScript, pero no
se encontraba incluido en el arreglo imports del
decorador Component.

Solución:

Se añadió Table al arreglo imports.

Aprendizaje:

Los componentes standalone deben declarar explícitamente
las dependencias utilizadas en sus plantillas.

### Reto 03 — Actualización de la librería

Problema:

Algunos cambios realizados en los componentes no se
reflejaban inmediatamente en la aplicación.

Solución:

Se recompiló ui-lib antes de ejecutar nuevamente
la aplicación.

Aprendizaje:

La aplicación consume el paquete compilado de la
librería y no sus archivos fuente directamente.

### Reto 04 — Restablecimiento del filtro

Problema:

La opción Todos los estados no permitía restablecer
correctamente una consulta filtrada.

Causa:

Se estaba utilizando una opción placeholder
deshabilitada como mecanismo de restablecimiento.

Solución:

Se incorporó una opción seleccionable con valor all.

En App, este valor se transforma en null antes de
actualizar el servicio.

Aprendizaje:

Una opción de presentación no debe confundirse
con un valor funcional del modelo.

### Reto 05 — Identificadores de formularios

Problema:

Chrome DevTools mostró advertencias relacionadas
con controles de formulario sin id o name.

Solución:

Se implementó un contador estático para generar
identificadores únicos en Select.

También se asociaron las etiquetas mediante el
atributo for.

Aprendizaje:

La accesibilidad debe considerarse desde el desarrollo
de los componentes reutilizables.

### Reto 06 — Estados de carga y errores

Problema:

Era necesario comprobar visualmente el comportamiento
de la aplicación cuando la conexión era lenta o fallaba.

Solución:

Se utilizaron las herramientas de red de Chrome DevTools
para simular una conexión 3G y el modo offline.

Se verificaron los skeletons, los mensajes de error
y la recuperación posterior de las consultas.

Aprendizaje:

Una interfaz debe proporcionar retroalimentación incluso
cuando no puede mostrar los datos esperados.

### Reto 07 — Componente generado sin utilizar

Problema:

La librería conservaba un componente predeterminado
generado por Angular CLI.

Este componente no formaba parte de los requisitos
y no utilizaba explícitamente OnPush.

Solución:

Se verificaron sus referencias y se eliminaron el
componente, su prueba y su exportación pública.

Aprendizaje:

La API pública debe contener únicamente los elementos
que forman parte del contrato de la librería.

### Reto 08 — Documentación y cambios accidentales

Problema:

Durante la edición de los comentarios JSDoc de Button
se eliminaron accidentalmente partes de su implementación.

Solución:

Se revisaron las diferencias mediante git diff y se
restauraron las declaraciones necesarias.

Posteriormente, se recompilaron ambos proyectos.

Aprendizaje:

Git permite detectar modificaciones no intencionadas
antes de registrarlas en el historial.

### Reto 09 — Información incompleta en los modales

Problema:

Algunos campos relacionados se mostraban únicamente
mediante cantidades.

Solución:

Se incorporaron listas desplegables y las URLs
correspondientes a los recursos relacionados.

Aprendizaje:

Es necesario revisar el contrato completo de los datos
y contrastarlo con los requisitos funcionales.

### Reto 10 — Prueba de una clase genérica

Problema:

La prueba inicial de Table presentó el error TS2314
debido a la ausencia de un argumento de tipo.

Solución:

Se definió una interfaz de prueba TestRow y se utilizó:

```typescript
TestBed.createComponent(Table<TestRow>);
```

Aprendizaje:

Los componentes genéricos necesitan un tipo concreto
cuando se instancian en determinados contextos.

### Reto 11 — Errores en una propuesta de pruebas

Problema:

Una propuesta de pruebas de Card generada con asistencia
de IA presentó errores relacionados con una importación
y una conversión de tipos.

Solución:

Se añadió la importación de Component y se utilizó
querySelector<HTMLButtonElement>() para obtener
una referencia correctamente tipada.

Aprendizaje:

El código generado por una herramienta de IA debe
revisarse y validarse antes de incorporarlo definitivamente.

### Reto 12 — Prueba del título desactualizada

Problema:

La prueba inicial de App esperaba el título generado
automáticamente por Angular CLI.

Solución:

Se actualizó la expectativa para comprobar el título
Rick and Morty Explorer.

Aprendizaje:

Las pruebas deben evolucionar junto con los cambios
funcionales de la aplicación.

### Reto 13 — Dependencia HTTP en pruebas de App

Problema:

Las pruebas iniciales de App no configuraban un backend
HTTP simulado.

La ejecución de ngOnInit() podía iniciar una consulta
real y aumentar el tiempo de ejecución.

Solución:

Se configuró HttpTestingController y se utilizaron
respuestas simuladas.

Resultados observados:

| Versión | Pruebas | Tiempo de app.spec.ts |
|---|---:|---:|
| Inicial | 2 | 4072 ms |
| Actualizada | 14 | 421 ms |

La reducción observada fue aproximadamente del 89.7 %.

Estos valores corresponden a ejecuciones concretas
y no constituyen una evaluación formal de rendimiento.

Aprendizaje:

Las pruebas automatizadas deben controlar las
dependencias externas para obtener resultados
reproducibles.

## 8. Decisiones técnicas relevantes

Las siguientes decisiones fueron incorporadas durante
el proceso de desarrollo asistido por inteligencia
artificial.

| Decisión | Justificación |
|---|---|
| Angular 21 | Cumple el requisito de Angular 17+ |
| Standalone | Facilita la composición de componentes |
| OnPush | Favorece una detección de cambios eficiente |
| Signals | Permite gestionar el estado reactivo |
| TypeScript strict | Detecta errores durante la compilación |
| Tabla genérica | Permite reutilizar diferentes estructuras |
| Tailwind CSS v3 | Cumple el requisito de estilos |
| Servicio centralizado | Separa las consultas de la interfaz |
| Cancelación HTTP | Evita respuestas desactualizadas |
| Filtro exclusivo de personajes | Respeta los parámetros de la API |
| Eliminación local | Demuestra acciones sin modificar datos externos |
| HttpTestingController | Evita dependencias HTTP reales en las pruebas |
| Conventional Commits | Mantiene un historial descriptivo |

## 9. Pruebas funcionales manuales

Durante el desarrollo se verificaron los siguientes
comportamientos utilizando la aplicación en el navegador.

| Comportamiento | Resultado observado |
|---|---|
| Carga inicial de personajes | Correcto |
| Cambio a episodios | Correcto |
| Cambio a ubicaciones | Correcto |
| Filtro Alive | Correcto |
| Filtro Dead | Correcto |
| Filtro Unknown | Correcto |
| Restablecimiento del filtro | Correcto |
| Deshabilitación de filtros incompatibles | Correcto |
| Skeleton loading | Correcto |
| Manejo de errores de conexión | Correcto |
| Recuperación después de un error | Correcto |
| Estado vacío | Correcto |
| Apertura de modales | Correcto |
| Visualización de campos relacionados | Correcto |
| Cancelación de eliminación | Correcto |
| Confirmación de eliminación | Correcto |
| Recuperación mediante nueva consulta | Correcto |

También se revisó el comportamiento responsivo mediante
las herramientas de desarrollo del navegador.

## 10. Pruebas automatizadas

Se utilizó Vitest junto con las herramientas de
pruebas proporcionadas por Angular.

Las implementaciones de las pruebas fueron desarrolladas
con asistencia de inteligencia artificial y posteriormente
ejecutadas y verificadas en el entorno local.

### Resultados de ui-lib

| Componente | Pruebas aprobadas |
|---|---:|
| Button | 8 |
| Card | 7 |
| Select | 11 |
| Table | 11 |
| Total | 37 |

### Resultados de demo-app

| Archivo | Pruebas aprobadas |
|---|---:|
| rick-and-morty.spec.ts | 15 |
| app.spec.ts | 14 |
| Total | 29 |

### Resultado acumulado

- Archivos de pruebas: 6.
- Pruebas aprobadas: 66.
- Pruebas fallidas: 0.

Comandos utilizados:

```bash
npx ng test ui-lib --watch=false
npx ng test demo-app --watch=false
```

No se realizó una medición del porcentaje de
cobertura del código.

## 11. Verificación final

El 26 de noviembre de 2026 se ejecutaron las
compilaciones finales de ambos proyectos.

```bash
npx ng build ui-lib
npx ng build demo-app
```

Resultados:

| Proyecto | Estado | Tiempo observado |
|---|---|---|
| ui-lib | Exitoso | 1.308 segundos |
| demo-app | Exitoso | 2.353 segundos |

Tamaño del bundle inicial de la aplicación:

- JavaScript: 164.31 kB.
- CSS: 13.84 kB.
- Total: 178.14 kB.
- Transferencia estimada: 50.66 kB.

Ambos proyectos finalizaron su compilación correctamente.

## 12. Historial de control de versiones

Se utilizaron commits incrementales para registrar
las funcionalidades, correcciones y documentación.

Algunos commits representativos son:

| Commit | Descripción |
|---|---|
| 3c6119b | chore: initialize angular workspace |
| bee6fd6 | feat: implement reusable card component |
| 5da8534 | feat: implement reusable select component |
| 1ee7b0b | feat: implement reusable table component |
| 84b2c96 | feat: integrate Rick and Morty API with dynamic filters |
| 4e054f4 | feat: implement dynamic resource detail modal |
| ac3590b | fix: improve select accessibility with unique identifiers |
| fe5ae3a | fix: allow resetting character status filter |
| 7b4c7dd | refactor: remove unused default library component |
| dcc0eb8 | docs: improve JSDoc and code formatting |
| 1fd1540 | feat: display complete resource details in modals |
| c22a581 | test: add comprehensive unit tests for UI components |
| 14104cf | test: add HTTP service and application integration tests |
| 7f9f3f2 | docs: add comprehensive project and component API documentation |

El historial completo puede consultarse mediante:

```bash
git log --oneline
```

## 13. Conceptos trabajados durante el desarrollo

Durante el proyecto trabajé con los siguientes conceptos.

Esta sección identifica los temas abordados durante
el desarrollo y no pretende afirmar que actualmente
poseo un dominio avanzado o independiente de todos ellos.

### Angular

- Angular Workspace.
- Angular Libraries.
- Standalone Components.
- Inyección de dependencias.
- ChangeDetectionStrategy.OnPush.
- Ciclo de vida ngOnInit.
- Signal inputs y outputs.
- Model signals.
- Signals y computed.
- Proyección de contenido.
- Renderizado condicional.

### TypeScript

- Interfaces.
- Tipos genéricos.
- Tipos de unión.
- Tipado estricto.
- Propiedades readonly.
- Modificadores de acceso.
- Eventos tipados.
- Manejo de valores nulos.

### Consumo de API

- Peticiones HTTP GET.
- Parámetros de consulta.
- Respuestas paginadas.
- Observables y suscripciones.
- Cancelación de peticiones.
- Manejo de errores.
- Estados de carga.

### Pruebas automatizadas

- Vitest.
- Angular TestBed.
- ComponentFixture.
- HttpTestingController.
- Respuestas HTTP simuladas.
- Espías y eventos.
- Pruebas unitarias.
- Pruebas de integración.

### Buenas prácticas

- Separación de responsabilidades.
- Reutilización de componentes.
- Documentación JSDoc.
- Conventional Commits.
- Accesibilidad básica.
- Diseño responsivo.

## 14. Limitaciones y mejoras futuras

### 14.1 Limitaciones técnicas

El proyecto se concentró en los requisitos principales
de la prueba técnica.

Actualmente:

- Se consulta la primera página de cada recurso.
- La eliminación de registros es exclusivamente local.
- Las respuestas HTTP 404 se interpretan como ausencia
  de resultados dentro del flujo actual.
- No se ha realizado una auditoría completa de accesibilidad.
- No se ha medido la cobertura del código.
- La librería no se encuentra publicada en npm.
- No se ha incorporado Storybook.

### 14.2 Mejoras técnicas futuras

Como mejoras futuras podrían implementarse:

- Paginación.
- Búsqueda por nombre.
- Filtros adicionales.
- Gestión avanzada del foco en modales.
- Pruebas end-to-end.
- Cobertura de código.
- Storybook.
- Publicación de la librería.
- Despliegue de la aplicación.

### 14.3 Fortalecimiento de conocimientos y autonomía

Debido al nivel de asistencia utilizado durante el
desarrollo, considero necesario continuar trabajando
en mi capacidad para comprender, explicar y modificar
el código de manera independiente.

Como plan de aprendizaje posterior a la entrega,
me propongo:

1. Reforzar los fundamentos de JavaScript y TypeScript.
2. Estudiar la arquitectura y los componentes de Angular.
3. Comprender el funcionamiento de Signals y OnPush.
4. Reconstruir componentes reutilizables sin recibir
   implementaciones completas de inteligencia artificial.
5. Practicar el consumo de servicios HTTP.
6. Implementar pruebas automatizadas de forma independiente.
7. Resolver ejercicios de depuración y modificación
   del código existente.
8. Realizar simulaciones de entrevistas técnicas.

Durante esta etapa buscaré utilizar la inteligencia
artificial principalmente para recibir explicaciones,
pistas y retroalimentación, en lugar de solicitar
directamente soluciones completas.

Este plan constituye un objetivo de aprendizaje futuro,
no una actividad que ya se haya completado.

## 15. Conclusión

El desarrollo permitió construir una librería de cuatro
componentes reutilizables y una aplicación demostrativa
integrada con una API REST pública.

El proyecto incorpora Angular Signals, TypeScript
estricto, componentes standalone, OnPush, Tailwind CSS v3
y pruebas automatizadas.

La inteligencia artificial tuvo una participación
significativa durante prácticamente todo el proceso,
incluyendo la generación de código, la resolución
de problemas y la elaboración de documentación.

Mi participación se concentró en la implementación
guiada, la ejecución de comandos, la revisión de
resultados, las pruebas funcionales y la gestión
del control de versiones.

Las propuestas generadas se incorporaron de manera
incremental y se validaron mediante compilaciones,
pruebas manuales y pruebas automatizadas.

El resultado registrado fue de 66 pruebas aprobadas
y compilaciones exitosas de ambos proyectos.

Estos resultados representan el funcionamiento técnico
del proyecto desarrollado con asistencia, pero no
equivalen a una demostración de autonomía completa
en Angular y TypeScript.

Reconozco la necesidad de continuar fortaleciendo
mis conocimientos y mi capacidad para desarrollar
soluciones de manera independiente.

Considero esta experiencia una oportunidad para
identificar los conceptos que necesito reforzar y
establecer una ruta de aprendizaje orientada hacia
una mayor autonomía profesional.

Esta bitácora busca presentar de forma transparente
el proceso de desarrollo, la participación de la
inteligencia artificial, las dificultades encontradas
y las validaciones realizadas.

---

Bitácora de desarrollo — Noviembre de 2026.
