# Práctica: Estilado de Componentes con React y Tailwind CSS

## Objetivo
Aprender a estilar componentes mediante clases utilitarias de Tailwind, gestionando estados, diseño responsive y coherencia visual.

## Decisiones de Diseño
- **Coherencia Visual:** Se ha optado por un diseño "Clean UI" con bordes muy redondeados y sombras suaves para dar un aspecto moderno.
- **Variantes:** El componente `Button` es totalmente dinámico, permitiendo cambiar su estilo mediante la prop `variant`.
- **Responsive:** - La `Navbar` oculta los enlaces en móvil (menú hamburguesa visual).
  - La `UserCard` utiliza `flex-col` en móviles y `md:flex-row` en pantallas grandes.
- **Accesibilidad:** Se han implementado estados `focus:ring` para que la navegación por teclado sea visible.

## Tecnologías usadas
- React + Vite
- Tailwind CSS (v4)

## Diseño en Figma
https://www.figma.com/design/EsDyiz8Y9AWZ29Dvm9TYrl/BOTONES-TAILWIND-VITE?node-id=0-1&t=ILMkhDkVHScnrPyL-1