# 🦆 RubberDuck Studio Frontend

**Una interfaz Angular moderna para conversaciones reflexivas con tu pato de goma virtual.**

RubberDuck Studio es una aplicación que te permite mantener conversaciones interactivas con un "pato de goma" virtual que puede ayudarte a reflexionar sobre tus ideas, debug de código, mentoría y momentos zen.

## ✨ Características

- 🎯 **4 Modos de Conversación**: Focus, Debug, Mentor, Zen
- 💬 **Interfaz tipo Terminal**: Diseño limpio y minimalista
- 💾 **Historial Persistente**: Guarda las últimas 10 conversaciones
- 🔄 **Tiempo Real**: Conexión con backend Node.js
- 🎨 **Tema Oscuro**: Optimizado para largas sesiones de coding
- ⌨️ **Atajos de Teclado**: Enter para enviar, Shift+Enter para nueva línea

## 🚀 Inicio Rápido

### Prerrequisitos
- Node.js 18+
- Angular CLI 20+
- Backend RubberDuck Studio corriendo en puerto 8080

### Instalación

```bash
# Clonar el repositorio
git clone https://github.com/YamiCueto/rubberduck-studio-frontend.git
cd rubberduck-studio-frontend

# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm start
```

## 🛠️ Desarrollo

Para iniciar el servidor de desarrollo:

```bash
ng serve
```

La aplicación estará disponible en `http://localhost:4200/` y se recargará automáticamente cuando modifiques los archivos.

## 📡 API Backend

La aplicación se conecta al backend en `http://localhost:8080/api/duck/reflect` con el siguiente formato:

**Request:**
```json
{
  "prompt": "Mi mensaje al pato",
  "mode": "Focus"
}
```

**Response:**
```json
{
  "responseText": "Respuesta reflexiva del pato"
}
```

## 🏗️ Arquitectura

- **Framework**: Angular 20 con Standalone Components
- **Estilos**: CSS inline con tema oscuro
- **HTTP Client**: Axios para requests al backend
- **Persistencia**: LocalStorage para historial de conversaciones
- **Tipado**: TypeScript estricto

## 🎨 Modos Disponibles

- **Focus**: Para concentrarse en tareas específicas
- **Debug**: Ayuda con resolución de problemas
- **Mentor**: Consejos y guía de desarrollo
- **Zen**: Reflexiones tranquilas y mindfulness

## 📝 Licencia

MIT License - ver el archivo [LICENSE](LICENSE) para más detalles.

## 🤝 Contribuciones

Las contribuciones son bienvenidas. Por favor:

1. Fork del proyecto
2. Crea una branch para tu feature (`git checkout -b feature/nueva-funcionalidad`)
3. Commit tus cambios (`git commit -m 'Agrega nueva funcionalidad'`)
4. Push a la branch (`git push origin feature/nueva-funcionalidad`)
5. Abre un Pull Request

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Karma](https://karma-runner.github.io) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
