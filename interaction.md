# Sistema de Interacción PcMcqueen

## Flujo de Usuario Cliente
1. **Landing Page**: Usuario llega y ve servicios destacados y formulario de creación de ticket
2. **Creación de Ticket**: 
   - Formulario con: Nombre, Email, Teléfono, Tipo de servicio, Descripción del problema, Prioridad
   - Generación automática de número de ticket único
   - Confirmación visual con número de ticket
3. **Seguimiento**: Usuario puede consultar estado del ticket con su número
4. **Notificaciones**: Sistema muestra actualizaciones de estado

## Flujo de Administrador
1. **Login**: Acceso seguro al panel de administración
2. **Dashboard**: Vista general de tickets con estadísticas
3. **Gestión de Tickets**:
   - Ver todos los tickets con filtros (estado, prioridad, fecha)
   - Actualizar estado de tickets (Recibido, En proceso, Esperando repuestos, Completado, Entregado)
   - Agregar notas internas y actualizaciones para clientes
4. **Reportes**: Estadísticas de servicios más comunes, tiempos de resolución

## Estados de Ticket
- **Nuevo**: Recién creado por cliente
- **Recibido**: Confirmado por administrador
- **En proceso**: Técnico trabajando en el problema
- **Esperando repuestos**: Necesitando componentes
- **Completado**: Reparación finalizada
- **Entregado**: Equipo entregado al cliente
- **Cancelado**: Ticket cancelado

## Tipos de Servicio
- Cambio de pantallas y piezas
- Instalación de hardware
- Instalación de software
- Formateo y limpieza
- Mantención preventiva
- Reparación de problemas técnicos