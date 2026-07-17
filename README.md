# Explota los Globos - React Application

## Información del Estudiante
* **Nombre del Estudiante:** Erwin Eduardo Matzul Ajcucun
* **Proyecto:** Reto Individual de React (Módulo Básico)

---

## Descripción del Juego
Explota los Globos es un juego interactivo pensado para niños y desarrollado con React. Al empezar, el jugador entra en una partida que dura exactamente 30 segundos donde van apareciendo globos de diferentes colores por la pantalla. El objetivo es hacer clic sobre ellos lo más rápido posible para acumular puntos antes de que desaparezcan.

Cada color de globo afecta el marcador de forma distinta:
* **Rojo:** Suma 1 punto
* **Verde:** Suma 2 puntos
* **Azul:** Suma 5 puntos
* **Negro:** Resta 3 puntos (Hay que evitarlos)

El juego está dividido en tres pantallas gracias al renderizado condicional de React: la Pantalla de Inicio (donde se pide el nombre del jugador y se leen las instrucciones), la Pantalla de Juego (la partida en directo) y la Pantalla Final (donde se ven los resultados detallados y se puede volver a jugar).

---

## Conceptos de React Utilizados
1. **Componentización:** Separación de la interfaz en componentes independientes y limpios para que cada uno se encargue de una sola tarea (el formulario, el encabezado, el área de juego, los globos individuales, etc.).
2. **Manejo de Estado (useState):** Control de los datos que van cambiando en tiempo real, como el nombre del usuario, los puntos, el tiempo restante, los contadores de estadísticas y la lista de los globos que están visibles en la pantalla.
3. **Uso de Props:** Paso de datos y funciones desde los componentes padres hacia los hijos. Por ejemplo, pasarle al componente Globo la función necesaria para generar uno nuevo cuando este sea explotado.
4. **Ciclo de Vida (useEffect):** Control de los procesos automáticos y asíncronos, como la cuenta regresiva del juego y el movimiento aleatorio de los globos en la cuadrícula.
5. **Renderizado Condicional:** Uso de operadores lógicos en App.jsx para que la aplicación muestre únicamente la pantalla que corresponde según el momento del juego (Inicio, Juego o Final).
6. **Inmutabilidad de Arreglos:** Actualización del tablero de juego (una cuadrícula basada en un arreglo de 16 posiciones) creando copias con el operador de propagación (...) para respetar la forma en que React maneja los estados sin mutar los datos originales directamente.

---

## Explicación del Uso de Context API
Para este proyecto decidí usar Context API (`JuegoContext` y `JuegoProvider`) para centralizar todo el estado fuerte de la partida en un solo lugar. Esto me evitó el problema de tener que pasar datos y funciones de un componente a otro a través de muchos niveles intermedios (lo que se conoce como *prop drilling*).

Gracias al contexto, cualquier componente de la aplicación puede acceder directamente al nombre del jugador, el tiempo que le queda, los puntos actuales, los contadores estadísticos de fin de partida y la función para reiniciar todo a cero cuando se quiere jugar otra vez.

---

## Dificultad Principal Encontrada y Solución

### Dificultad:
Lo que más me costó resolver fue el manejo de los temporizadores asíncronos (`setInterval`) que controlan la cuenta regresiva del juego y el movimiento automático de los globos en el tablero. Al principio, cuando el tiempo llegaba a cero y la pantalla cambiaba a la de resultados, los intervalos seguían corriendo por detrás en la memoria de la computadora. Esto hacía que el juego intentara seguir actualizando los globos y modificando el puntaje de una pantalla que ya no existía, provocando errores en la consola y fugas de memoria (*memory leaks*).

### Solución:
Para solucionarlo tuve que ponerme a estudiar a fondo cómo funcionan los temporizadores en JavaScript y cómo se comportan dentro del ciclo de vida de los efectos en React. Aprendí que la clave estaba en usar las funciones de retorno o limpieza (*cleanup functions*) que ofrece el hook `useEffect`. Guardé las referencias de los intervalos en variables y programé el retorno del hook para que, en el momento exacto en que la partida termine o el área de juego se desmonte, se ejecute automáticamente un `clearInterval`. Con esto logré frenar en seco todos los procesos asíncronos, asegurando que el juego se detenga por completo y de forma limpia.

---

## Instrucciones para Ejecutar el Proyecto

1. **Clonar el repositorio:**
   ```bash
   git clone <URL_DEL_REPOSITORIO>
   ```

2. **Acceder a la carpeta del proyecto:**
   ```bash
   cd PROYECTOREACT
   ```

3. **Instalar las dependencias de Node:**
   ```bash
   npm install
   ```

4. **Correr el servidor de desarrollo:**
   ```bash
   npm run dev
   ```

---

## Capturas de Pantalla

A continuación se muestran las distintas interfaces que componen el ciclo de vida del juego:

### 1. Pantalla Inicial
*Aquí el jugador registra su nombre, lee las instrucciones y conoce el valor de cada globo antes de iniciar:*

![Pantalla Inicial](./capturas/pantalla_inicial.png)

### 2. Partida Activa
*Vista del lienzo de juego durante los 30 segundos de la partida, mostrando los globos en la cuadrícula y el marcador en tiempo real:*

![Partida Activa](./capturas/pantalla_juego.png)

### 3. Pantalla de Resultados
*Balance final con las estadísticas detalladas de la partida, el mensaje personalizado según el puntaje y el botón de reinicio:*

![Pantalla de Resultados](./capturas/pantalla_final.png)


5. **Probar el juego:** Abre tu navegador e ingresa a la dirección local que te aparezca en la terminal (por lo general es http://localhost:5173/).
