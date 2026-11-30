# Inventario de los equipos de red del aula (UT 5 · Fase 5)

| Fichero | Contenido |
|---|---|
| `inventario.xml` | Seis equipos (router, switch, punto de acceso, dos servidores e impresora) con IP, MAC, ubicación y fecha de compra. |
| `inventario.xsd` | Esquema que lo valida: `xs:pattern` para la IP, la MAC y el id, `xs:date` para las fechas, enumeraciones para tipo y estado, mínimo cinco equipos y `xs:unique` para que no se repitan id, IP ni MAC. |
| `inventario.json` | Los mismos datos en JSON. |

Validación:

```bash
xmllint --noout --schema inventario.xsd inventario.xml
# inventario.xml validates
```

## Atributos frente a elementos

- **Atributos** (`id`, `tipo`, `estado`, `rack`, `unidad`): son datos *sobre* el equipo, de valor simple, que no se repiten y sirven para identificarlo o clasificarlo.
- **Elementos** (`nombre`, `marca`, `modelo`, `red`, `ubicacion`, `fechaCompra`, `puertos`, `notas`): son el contenido del equipo. `red` agrupa IP y MAC porque tiene estructura y en el futuro podría repetirse (un servidor con dos interfaces).

## Comparativa breve

| Aspecto | XML | JSON |
|---|---|---|
| Tamaño formateado / minificado | 2724 / 2227 bytes | 2443 / 1814 bytes |
| Tipos de datos | Todo es texto; los tipos los pone el XSD | Número, texto, booleano, null, objeto y array nativos |
| Validación | XSD con patrones de IP/MAC y fechas, muy madura | Necesita JSON Schema aparte |
| Comentarios y atributos | Sí | No |
| Lectura desde scripts | Necesita un analizador XML | `JSON.parse`, `ConvertFrom-Json`, `jq`, Python `json` |

**Para exportar el inventario a una herramienta de monitorización usaría JSON.** Las herramientas actuales (Zabbix, Grafana, Prometheus, NetBox) se integran mediante API REST que reciben y devuelven JSON, ocupa menos y se procesa directamente desde scripts de administración (`jq`, PowerShell, Python). XML lo reservaría para el archivo «oficial» del inventario si hay que validarlo de forma estricta o intercambiarlo con un sistema que lo exija.
