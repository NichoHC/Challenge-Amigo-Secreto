# Challenge - Amigo Secreto 🎁

Este proyecto forma parte de un challenge de **Alura Latam**, donde el principal objetivo es fortalecer la **lógica de programación con JavaScript**.  
El HTML y CSS fueron entregados por la plataforma, y la tarea consistía en implementar la funcionalidad usando JS.

---

## 🚀 Funcionalidades Implementadas

- **Agregar amigos**:  
  El usuario puede ingresar nombres en un input.  
  - Se valida que no se permitan valores vacíos.  
  - No se aceptan números como nombres.  
  - El input se limpia automáticamente después de agregar un amigo.

- **Mostrar lista de amigos**:  
  Cada nombre ingresado se renderiza dinámicamente en una lista `<ul>`.

- **Sortear amigo secreto**:  
  - Se selecciona un amigo de manera **aleatoria** usando `Math.random()` y `Math.floor()`.  
  - El resultado se muestra en pantalla.  
  - Después del sorteo, la lista y el array de amigos se reinician para permitir un nuevo sorteo.
