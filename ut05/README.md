# UT 5 · XML, DTD y Schemas — El catálogo de BiciRuta

| Carpeta | Contenido |
|---|---|
| `inicio/` | Material de partida: `catalogo_roto.xml`, `datos_catalogo.txt`, `pedido_sin_namespaces.xml`. |
| `catalogo/` | `catalogo.xml` + `catalogo.dtd` (Fases 1–2), `catalogo-xsd.xml` + `catalogo.xsd` (Fase 3), `pedido.xml` con espacios de nombres, `catalogo.json` (Fase 4). |
| `catalogo/pruebas/` | Pruebas de rechazo R1–R7, una copia por prueba y por gramática (`_dtd.xml` / `_xsd.xml`). |
| `catalogo/medidas/` | Versiones minificadas de XML y JSON para medir tamaños. |
| `catalogo/ampliacion/` | `catalogo.schema.json` (JSON Schema), pruebas R1, R3, R5 y R6 en JSON y `catalogo.yaml`. |
| `inventario/` | Ejercicio de la unidad: inventario de red del aula en XML + XSD + JSON y comparativa. |

## Comprobaciones (desde `catalogo/`)

```bash
xmllint --noout catalogo.xml                                  # bien formado
xmllint --noout --valid catalogo.xml                          # DTD
xmllint --noout --schema catalogo.xsd catalogo-xsd.xml        # XSD
xmllint --noout pedido.xml                                    # espacios de nombres

for f in pruebas/*_dtd.xml; do echo "== $f"; xmllint --noout --valid "$f"; done
for f in pruebas/*_xsd.xml; do echo "== $f"; xmllint --noout --schema catalogo.xsd "$f"; done
```

## Resultado de las pruebas de rechazo

| N.º | Cambio en BR-0202 | DTD | XSD |
|---|---|---|---|
| R1 | Precio «gratis» | No lo detecta | Lo rechaza |
| R2 | `ref` repetida (BR-0201) | Lo rechaza | Lo rechaza |
| R3 | Categoría «ropa» | Lo rechaza | Lo rechaza |
| R4 | Sin `stock` | Lo rechaza | Lo rechaza |
| R5 | `ref="X-2"` | No lo detecta | Lo rechaza |
| R6 | Stock -3 | No lo detecta | Lo rechaza |
| R7 | `precio` antes que `nombre` | Lo rechaza | Lo rechaza |
