# ✈️ Plane Blockly Game

Un entorno de aprendizaje de programación visual interactivo donde el objetivo es guiar un avión hacia la meta evitando obstáculos dinámicos. Este proyecto utiliza **Blockly** para la generación de lógica y **React** para la simulación del entorno.

## 🚀 Características Principales

* **Programación Basada en Bloques**: Integración de Google Blockly con bloques personalizados para control de flujo (bucles, condicionales) y movimientos espaciales.
* **Obstáculos Dinámicos**: Sistema de generación aleatoria de montañas que evita posiciones fijas, obligando al usuario a implementar lógica de detección (`if/else`).
* **Motor de Ejecución Asíncrono**: Intérprete que transpila bloques a JavaScript y gestiona una cola de movimientos (`moveQueue`) para animaciones fluidas.
* **UX Inteligente**: 
    * **Bloques Huérfanos**: Los bloques no conectados al nodo principal se oscurecen automáticamente para indicar inactividad.
    * **Escalado Dinámico**: Configuración de `startScale: 1.3` para una visibilidad óptima en monitores de alta resolución.

## 🛠️ Stack Tecnológico

* **Core**: [React.js](https://reactjs.org/)
* **Lógica Visual**: [Blockly](https://developers.google.com/blockly)
* **Generador**: `javascriptGenerator` de Blockly.
* **Tooling**: Vite / NPM.

## 📂 Arquitectura del Proyecto

```text
src/
├── blockly/
│   ├── Blocks.js         # Definición geométrica y funcional de bloques.
│   ├── Toolbox.js        # Configuración de categorías y paleta de herramientas.
│   └── Config.js         # Inyección de Blockly y Listeners de UI.
├── utils/
│   └── gameLogic.js      # Motor físico: colisiones, límites y animación.
├── game/
│   └── Game.jsx          # Componente principal y gestión de estado de simulación.
└── assets/               # Estilos globales y recursos visuales. 
```

## 🧠 Lógica del Motor (Engine)
### El flujo de ejecución se divide en tres capas de abstracción:

Capa de Transpilación: Convierte el AST (Abstract Syntax Tree) de Blockly en código ejecutable.

Capa de Simulación (Pre-computación): Se realiza un eval() del código en un entorno controlado donde las funciones de movimiento no desplazan al avión, sino que llenan una cola de datos (moveQueue). Esto permite detectar choques o salidas del mapa antes de mostrar la animación.

Capa de Animación: Un loop basado en setTimeout procesa la cola de movimientos, actualizando el estado de React y validando la victoria mediante la función isSameTile.

## 🔧 Instalación
Clonar el repositorio:

```Bash

git clone [https://github.com/tu-usuario/plane-blockly-game.git](https://github.com/tu-usuario/plane-blockly-game.git)
```

### Instalar dependencias:

```Bash
npm install
```


### Lanzar entorno de desarrollo:

```Bash
npm run dev
```


## 📝 Decisiones Técnicas 

Manejo de Colisiones: Se implementó una función de proximidad con un umbral de 10px para mitigar errores de redondeo en operaciones de punto flotante durante el cálculo de posiciones.

Validación de Límites: El motor utiliza una función isOutOfBounds desacoplada para permitir futuras modificaciones en el tamaño del mapa sin afectar la lógica de movimiento.
