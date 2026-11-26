
# Rick and Morty Explorer

Librería de componentes UI reutilizables desarrollada con Angular,
TypeScript y Tailwind CSS, acompañada de una aplicación demostrativa
que consume la API pública de Rick and Morty.

Proyecto desarrollado como prueba técnica para el cargo de
Aprendiz / Practicante Frontend Developer.

## 1. Descripción del proyecto

El objetivo del proyecto es construir una librería de componentes
reutilizables, correctamente tipados y desacoplados de la lógica
de negocio.

La aplicación demostrativa integra los cuatro componentes de la
librería en un explorador de recursos del universo de Rick and Morty.

### Funcionalidades

- Consulta de personajes, episodios y ubicaciones.
- Filtrado de personajes por estado.
- Actualización dinámica de columnas y registros.
- Indicadores del estado de las consultas.
- Skeleton loading durante las peticiones HTTP.
- Manejo de errores y resultados vacíos.
- Modales con información detallada de cada recurso.
- Eliminación temporal de registros con confirmación.
- Diseño responsivo con temática oscura.
- Gestión reactiva del estado mediante Angular Signals.

## 2. Tecnologías utilizadas

| Tecnología | Versión |
|---|---|
| Angular | 21.2.26 |
| Angular CLI | 21.2.31 |
| TypeScript | 5.9.3 |
| Tailwind CSS | 3.4.19 |
| RxJS | 7.8.2 |
| Node.js | 24.21.0 |
| npm | 11.19.0 |
| Vitest | 4.1.12 |
| Git | Control de versiones |
| Rick and Morty API | API REST pública |

Las versiones corresponden al entorno utilizado durante el desarrollo.

## 3. Arquitectura del proyecto

El proyecto está organizado como un Angular Workspace con dos
proyectos independientes: una librería de componentes y una
aplicación que consume su API pública.

```text
prueba-tecnica-frontend/
├── projects/
│   ├── ui-lib/
│   │   └── src/
│   │       ├── lib/
│   │       │   ├── button/
│   │       │   ├── card/
│   │       │   ├── select/
│   │       │   └── table/
│   │       └── public-api.ts
│   │
│   └── demo-app/
│       └── src/
│           ├── app/
│           │   ├── models/
│           │   │   └── rick-and-morty.models.ts
│           │   ├── services/
│           │   │   ├── rick-and-morty.ts
│           │   │   └── rick-and-morty.spec.ts
│           │   ├── app.ts
│           │   ├── app.html
│           │   ├── app.css
│           │   ├── app.config.ts
│           │   └── app.spec.ts
│           └── styles.css
├── angular.json
├── package.json
├── package-lock.json
├── tsconfig.json
├── README.md
└── DEVELOPMENT_LOG.md
```

### ui-lib

Contiene los cuatro componentes reutilizables:

- Button
- Card
- Select
- Table

Los componentes no conocen el dominio de Rick and Morty ni
realizan peticiones HTTP.

Su responsabilidad es presentar información, gestionar
interacciones y emitir eventos al componente consumidor.

### demo-app

Es responsable de:

- Consumir los componentes de ui-lib.
- Gestionar los filtros seleccionados.
- Configurar las columnas de la tabla.
- Interpretar las acciones de los componentes.
- Mostrar los modales de detalles y confirmación.

### Servicio RickAndMorty

Centraliza las peticiones HTTP y administra el estado de los
recursos mediante Angular Signals.

```mermaid
flowchart TD
    U[Usuario] --> A[Demo App]
    A --> L[UI Component Library]
    L -->|Eventos| A
    A --> S[RickAndMorty Service]
    S --> H[HttpClient]
    H --> API[Rick and Morty API]
    API --> H
    H --> S
    S -->|Signals| A
```

La librería se consume mediante su API pública:

```typescript
import { Button, Card, Select, Table } from 'ui-lib';

import type {
  SelectOption,
  TableColumn,
  TableAction,
} from 'ui-lib';
```

No se utilizan importaciones internas directas desde demo-app
hacia los archivos fuente de la librería.

## 4. Instalación y ejecución

### Requisitos previos

- Node.js compatible con Angular 21.
- npm.
- Git, si se desea clonar el repositorio.
- Conexión a Internet para instalar dependencias y consultar la API.

Se recomienda utilizar Node.js 24, versión empleada durante
el desarrollo.

### Instalar dependencias

Desde la raíz del proyecto:

```bash
npm install
```

### Compilar la librería

```bash
npx ng build ui-lib
```

Este comando genera el paquete compilado en:

```text
dist/ui-lib/
```

La compilación de la librería debe realizarse antes de ejecutar
la aplicación demostrativa.

### Ejecutar la aplicación

```bash
npx ng serve demo-app
```

Abrir en el navegador:

http://localhost:4200

Si se realizan cambios en los componentes de la librería,
será necesario recompilar ui-lib.

Durante el desarrollo también puede utilizarse:

```bash
npx ng build ui-lib --watch
```

En otra terminal:

```bash
npx ng serve demo-app
```

### Compilar para producción

```bash
npx ng build ui-lib
npx ng build demo-app
```

Los archivos generados estarán disponibles en:

```text
dist/ui-lib/
dist/demo-app/
```

## 5. API de componentes

Todos los componentes de producción utilizan:

- Standalone Components.
- ChangeDetectionStrategy.OnPush.
- Angular Signals API.
- Tipado estricto de TypeScript.
- Prefijo ui-.
- Estilos mediante Tailwind CSS v3.
- Documentación JSDoc.

### 5.1 Button — ui-button

Componente reutilizable para ejecutar acciones mediante botones
con diferentes variantes visuales, tamaños y estados.

| Tipo | Propiedad | Tipo TypeScript | Valor inicial |
|---|---|---|---|
| input() | label | string | Botón |
| input() | variant | ButtonVariant | primary |
| input() | size | ButtonSize | md |
| input() | disabled | boolean | false |
| input() | loading | boolean | false |
| output() | clicked | void | — |

#### Tipos

```typescript
type ButtonVariant = 'primary' | 'secondary' | 'danger';

type ButtonSize = 'sm' | 'md' | 'lg';
```

#### Comportamiento

- Primary: acciones principales.
- Secondary: acciones complementarias.
- Danger: acciones de eliminación.
- Disabled: bloquea la interacción.
- Loading: muestra un spinner y bloquea la interacción.
- Clicked: emite un evento cuando el botón está habilitado
  y no se encuentra cargando.

#### Ejemplo de uso

```html
<ui-button
  label="Guardar"
  variant="primary"
  size="md"
  (clicked)="save()"
/>

<ui-button
  label="Cancelar"
  variant="secondary"
  size="sm"
/>

<ui-button
  label="Eliminar"
  variant="danger"
  size="lg"
  (clicked)="remove()"
/>

<ui-button
  label="Cargando..."
  [loading]="true"
/>
```

### 5.2 Card — ui-card

Contenedor reutilizable que permite presentar información
y proyectar contenido personalizado.

| Tipo | Propiedad | Tipo TypeScript | Valor inicial |
|---|---|---|---|
| input() | title | string | Tarjeta |
| input() | subtitle | string o null | null |
| input() | elevation | CardElevation | flat |
| output() | headerClicked | void | — |
| ng-content | Contenido proyectado | HTML | — |

#### Tipos

```typescript
type CardElevation = 'flat' | 'raised' | 'outlined';
```

#### Variantes

- Flat: contenedor sin sombra adicional.
- Raised: contenedor con sombra.
- Outlined: contenedor con borde visible.

El evento headerClicked se emite cuando el usuario
interactúa con el botón del encabezado.

#### Ejemplo de uso

```html
<ui-card
  title="Información del personaje"
  subtitle="Detalles del registro"
  elevation="raised"
  (headerClicked)="onHeaderClick()"
>
  <p>Contenido personalizado de la tarjeta.</p>

  <ui-button
    label="Cerrar"
    variant="secondary"
    (clicked)="close()"
  />
</ui-card>
```

### 5.3 Select — ui-select

Componente reutilizable para seleccionar opciones mediante
un elemento select nativo.

| Tipo | Propiedad | Tipo TypeScript | Valor inicial |
|---|---|---|---|
| input() | options | SelectOption[] | [] |
| input() | label | string | Seleccionar |
| input() | placeholder | string | Seleccione una opción |
| input() | loading | boolean | false |
| input() | disabled | boolean | false |
| model() | value | string o null | null |
| output() | selectionChange | SelectOption | — |

#### Interfaz

```typescript
interface SelectOption {
  label: string;
  value: string;
}
```

#### Comportamiento

- Permite seleccionar opciones dinámicas.
- Admite enlace bidireccional mediante model().
- Emite el objeto SelectOption completo al cambiar.
- Bloquea la interacción durante loading o disabled.
- Genera identificadores únicos para asociar el label
  con su correspondiente elemento select.

#### Ejemplo de configuración

```typescript
import { signal } from '@angular/core';
import type { SelectOption } from 'ui-lib';

readonly selectedResource = signal<string | null>('character');

readonly resourceOptions: SelectOption[] = [
  { label: 'Personajes', value: 'character' },
  { label: 'Episodios', value: 'episode' },
  { label: 'Ubicaciones', value: 'location' },
];
```

#### Ejemplo de uso

```html
<ui-select
  label="Recurso"
  placeholder="Seleccione un recurso"
  [options]="resourceOptions"
  [(value)]="selectedResource"
  (selectionChange)="onResourceChanged($event)"
/>
```

### 5.4 Table — ui-table

Tabla genérica que permite representar diferentes estructuras
de datos sin depender de un dominio específico.

| Tipo | Propiedad | Tipo TypeScript | Descripción |
|---|---|---|---|
| input() | columns | TableColumn[] | Columnas visibles |
| input() | rows | T[] | Registros |
| input() | loading | boolean | Estado de carga |
| input() | emptyMessage | string | Mensaje sin resultados |
| input() | errorMessage | string o null | Mensaje de error |
| output() | actionTriggered | TableAction de T | Acción y registro |

#### Interfaces

```typescript
interface TableColumn {
  key: string;
  header: string;
}

interface TableAction<T> {
  action: 'view' | 'delete';
  row: T;
}
```

#### Comportamiento

- Renderiza columnas y registros dinámicamente.
- Utiliza un tipo genérico T para representar los registros.
- Convierte los valores de las celdas a texto.
- Representa valores nulos o indefinidos mediante un guion.
- Muestra cinco filas skeleton durante la carga.
- Presenta mensajes de error y ausencia de resultados.
- Emite las acciones view y delete con el registro asociado.
- Delega la interpretación de las acciones al componente padre.

#### Ejemplo de configuración

```typescript
import type { TableColumn, TableAction } from 'ui-lib';

interface Product {
  id: number;
  name: string;
  price: number;
}

readonly columns: TableColumn[] = [
  { key: 'id', header: 'ID' },
  { key: 'name', header: 'Producto' },
  { key: 'price', header: 'Precio' },
];

readonly products: Product[] = [
  { id: 1, name: 'Teclado', price: 100 },
  { id: 2, name: 'Monitor', price: 250 },
];

onProductAction(event: TableAction<Product>): void {
  console.log(event.action, event.row);
}
```

#### Ejemplo de uso

```html
<ui-table
  [columns]="columns"
  [rows]="products"
  [loading]="false"
  emptyMessage="No se encontraron productos"
  [errorMessage]="null"
  (actionTriggered)="onProductAction($event)"
/>
```

Los ejemplos anteriores son ilustrativos. Los métodos asociados
a los eventos deben implementarse en el componente consumidor.

## 6. Integración con Rick and Morty API

URL base:

https://rickandmortyapi.com/api

### Endpoints utilizados

| Recurso | Método | Endpoint |
|---|---|---|
| Personajes | GET | /character |
| Episodios | GET | /episode |
| Ubicaciones | GET | /location |
| Personajes vivos | GET | /character?status=alive |
| Personajes muertos | GET | /character?status=dead |
| Estado desconocido | GET | /character?status=unknown |

### Gestión del estado

El servicio RickAndMorty administra cinco Signals principales.

| Signal | Tipo | Responsabilidad |
|---|---|---|
| resource | ResourceType | Recurso activo |
| status | CharacterStatus o null | Filtro seleccionado |
| records | Resource[] | Registros obtenidos |
| loading | boolean | Estado de carga |
| error | string o null | Mensaje de error |

### Modelos de datos

Las interfaces están definidas en:

```text
projects/demo-app/src/app/models/rick-and-morty.models.ts
```

Los modelos principales son:

- Character
- Episode
- Location
- ApiResponse<T>
- Resource
- ResourceType
- CharacterStatus

```typescript
type ResourceType = 'character' | 'episode' | 'location';

type CharacterStatus = 'alive' | 'dead' | 'unknown';

type Resource = Character | Episode | Location;
```

### Flujo de funcionamiento

1. La aplicación inicia con el recurso character.
2. El servicio realiza una petición HTTP GET.
3. La tabla muestra skeleton loading durante la consulta.
4. La respuesta actualiza el Signal records.
5. La interfaz reacciona automáticamente al nuevo estado.
6. El usuario puede cambiar el recurso o aplicar un filtro.
7. El servicio cancela cualquier petición anterior pendiente
   antes de realizar una nueva consulta.

### Filtro de estado

El parámetro status está disponible para el endpoint
de personajes.

Por esta razón, el selector de estado se deshabilita al
seleccionar episodios o ubicaciones.

Al cambiar de recurso, el filtro se restablece automáticamente.

La opción Todos los estados permite consultar personajes
sin enviar el parámetro status.

## 7. Decisiones técnicas y de diseño

### Standalone Components

Se utilizaron componentes standalone para reducir la dependencia
de NgModules y facilitar la reutilización de los componentes.

### ChangeDetectionStrategy.OnPush

Se utilizó OnPush en los componentes de producción para favorecer
una detección de cambios eficiente y aprovechar la integración
con Angular Signals.

### Signals API

Se utilizaron input(), output() y model() en lugar de los
decoradores tradicionales de entrada y salida.

El estado reactivo de la aplicación se administra mediante
signal() y las columnas dinámicas mediante computed().

### Separación de responsabilidades

La librería contiene exclusivamente componentes de interfaz.

El servicio centraliza las peticiones HTTP y el estado de los
recursos, mientras que App coordina las interacciones del usuario.

### Tabla genérica

Table utiliza un tipo genérico para representar diferentes
estructuras de datos.

Esto permite utilizar el mismo componente con personajes,
episodios, ubicaciones u otros dominios.

### Cancelación de peticiones HTTP

El servicio almacena la suscripción de la petición activa.

Antes de iniciar una nueva consulta, cancela la anterior mediante
unsubscribe(), evitando que una respuesta desactualizada
sobrescriba los registros del recurso seleccionado.

### Manejo de errores

Los errores HTTP distintos de 404 generan un mensaje visible
en la tabla.

Las respuestas 404 se interpretan como ausencia de resultados
dentro del flujo actual del explorador.

### Eliminación local

La API utilizada es de consulta y el proyecto no realiza
peticiones DELETE.

La eliminación se aplica únicamente al Signal records,
después de solicitar confirmación al usuario.

Los registros originales pueden recuperarse al realizar
una nueva consulta.

### Diseño visual

Se eligió una temática oscura con tonos azul oscuro, gris
y verde, inspirada en el universo de Rick and Morty.

Los estilos se implementaron exclusivamente con Tailwind CSS v3,
sin utilizar librerías externas de componentes.

Se incorporaron estados visuales de carga, error, hover,
focus y disabled según la responsabilidad de cada componente.

### Accesibilidad

Se utilizaron elementos HTML nativos, indicadores de foco,
etiquetas asociadas a los selectores, atributos aria-busy
y roles dialog, alertdialog y alert.

Estas medidas constituyen una base de accesibilidad, aunque
no representan una auditoría completa de conformidad WCAG.

### TypeScript estricto

El proyecto utiliza strict: true y strictTemplates: true.

Los modelos, eventos y propiedades están tipados explícitamente.
No se utiliza el tipo any en el código fuente TypeScript
de los proyectos.

## 8. Pruebas automatizadas

El proyecto utiliza Vitest y Angular TestBed.

Se implementaron pruebas unitarias para los cuatro componentes
de la librería, pruebas del servicio HTTP y pruebas de
integración de la aplicación.

### Resultados

| Componente o servicio | Pruebas aprobadas |
|---|---:|
| Button | 8 |
| Card | 7 |
| Select | 11 |
| Table | 11 |
| RickAndMorty | 15 |
| App | 14 |
| Total | 66 |

### Ejecutar pruebas de la librería

```bash
npx ng test ui-lib --watch=false
```

### Ejecutar pruebas de la aplicación

```bash
npx ng build ui-lib
npx ng test demo-app --watch=false
```

Las pruebas HTTP utilizan HttpTestingController y respuestas
simuladas para evitar depender de la disponibilidad de la API.

Se verifican comportamientos como:

- Entradas y salidas de los componentes.
- Variantes visuales y estados.
- Proyección de contenido.
- Selección de opciones.
- Renderizado de estructuras de datos genéricas.
- Peticiones HTTP y parámetros de consulta.
- Cancelación de peticiones anteriores.
- Manejo de errores.
- Actualización dinámica de columnas.
- Apertura y cierre de modales.
- Confirmación y cancelación de eliminaciones.

Las 66 pruebas fueron aprobadas en las ejecuciones realizadas
durante el desarrollo.

El porcentaje de cobertura de código no fue medido.

## 9. Verificación de compilación

Resultados registrados el 26 de noviembre de 2026:

| Proyecto | Resultado |
|---|---|
| ui-lib | Compilación exitosa |
| demo-app | Compilación exitosa |
| Pruebas automatizadas | 66 aprobadas |
| Pruebas fallidas | 0 |

### Tamaño del bundle inicial de demo-app

| Archivo | Tamaño | Transferencia estimada |
|---|---:|---:|
| JavaScript | 164.31 kB | 47.73 kB |
| CSS | 13.84 kB | 2.94 kB |
| Total | 178.14 kB | 50.66 kB |

Los valores corresponden a la compilación registrada y pueden
variar según el entorno y las modificaciones posteriores.

## 10. Control de versiones

Se utilizó Git con commits descriptivos siguiendo
la convención Conventional Commits.

Prefijos utilizados:

- feat: incorporación de funcionalidades.
- fix: corrección de errores.
- refactor: reorganización del código.
- docs: cambios en documentación.
- test: incorporación de pruebas.
- chore: configuración y mantenimiento.

## 11. Alcance y posibles mejoras

El proyecto cumple el propósito de demostrar la reutilización
de componentes y la integración con una API REST.

Las posibles mejoras incluyen:

- Paginación de los resultados de la API.
- Búsqueda de registros por nombre.
- Gestión avanzada del foco en los modales.
- Medición de cobertura de código.
- Storybook para visualizar los componentes de forma aislada.
- Publicación de la librería como paquete npm.
- Despliegue público de la aplicación demostrativa.

Actualmente, la aplicación muestra los resultados de la primera
página de cada consulta.

La librería se compila como paquete Angular local y no se
encuentra publicada en npm.

## 12. Bitácora de desarrollo

El proceso de desarrollo, los retos encontrados, las decisiones
técnicas y el uso de herramientas de inteligencia artificial
se documentan en:

[DEVELOPMENT_LOG.md](./DEVELOPMENT_LOG.md)

## 13. Referencias

- Angular: https://angular.dev/
- Angular Libraries: https://angular.dev/tools/libraries/creating-libraries
- Angular Signals: https://angular.dev/guide/signals
- TypeScript: https://www.typescriptlang.org/
- Tailwind CSS v3: https://v3.tailwindcss.com/
- Rick and Morty API: https://rickandmortyapi.com/documentation
- Vitest: https://vitest.dev/
- Conventional Commits: https://www.conventionalcommits.org/

---

Proyecto desarrollado como prueba técnica Frontend Developer
— Noviembre de 2026.
