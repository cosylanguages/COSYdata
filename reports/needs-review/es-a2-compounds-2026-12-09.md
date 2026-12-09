# Spanish A2 compound review — 2026-12-09

## Scope

Spanish A2 now has **1,200 entries**, of which **189 are compounds** (15.75%). The final three A2 expansion batches contributed 173 compounds. All definitions and examples are in Spanish, and IPA is Castilian.

This review covers the compound entries only. It does not reclassify entries by CEFR level, because the repository has no authoritative CEFR source for multiword Spanish expressions. Borderline items are listed for a later editorial decision.

## Fixed in this review

### Duplicate concepts merged

| Removed entry | Kept entry | Reason |
| --- | --- | --- |
| `es:seguro-de-salud:noun` | `es:seguro-medico:noun` | Same meaning: health insurance |
| `es:historia-clinica:noun` | `es:historial-medico:noun` | Same meaning: medical record |
| `es:equipaje-de-cabina:noun` | `es:equipaje-de-mano:noun` | Same meaning: cabin baggage |

All three removed IDs are aliases in `shared/id-aliases.json`. Three A2 single-word entries replace them: `botiquín`, `termómetro`, `maletero`.

### Theme corrections

| Entry | Old theme | New theme |
| --- | --- | --- |
| `cambio de moneda` | travel / transport | money / banking |
| `tarjeta de crédito` | travel / transport | money / payments |
| `guía turístico` | travel / vehicles_transportation | travel / transport |

## Retained as valid A2 compounds

These are lexicalised terms or strong everyday collocations. They are useful at A2 and should stay unless an authoritative level source says otherwise.

- Travel: `vuelo directo`, `vuelo con escala`, `billete de ida`, `billete de vuelta`, `tarjeta de embarque`, `sala de embarque`, `puerta de embarque`, `equipaje de mano`, `equipaje facturado`, `control de pasaportes`, `recogida de equipajes`, `reserva de hotel`, `agencia de viajes`, `oficina de turismo`, `alquiler de coches`, `cambio de moneda`, `tarjeta de crédito`, `cinturón de seguridad`, `transporte público`.
- Health: `centro de salud`, `consulta médica`, `receta médica`, `análisis de sangre`, `presión arterial`, `dolor de garganta`, `dolor de espalda`, `sala de espera`, `primeros auxilios`, `seguro médico`, `historial médico`.
- Housing: `agua caliente`, `agua fría`, `aire acondicionado`, `cuarto de baño`, `sala de estar`, `planta baja`, `primer piso`, `armario empotrado`, `ventana corredera`, `buzón de correos`, `puerta principal`.
- Food: `aceite de oliva`, `zumo de naranja`, `agua mineral`, `pan integral`, `comida rápida`, `dieta equilibrada`, `carne de cerdo`, `carne de ternera`, `filete de pescado`, `leche entera`, `queso fresco`, `huevo frito`.
- Weather: `ola de calor`, `ola de frío`, `temperatura máxima`, `temperatura mínima`, `tormenta eléctrica`, `cielo despejado`, `viento fuerte`.
- Animals: `animal doméstico`, `animal salvaje`, `especie protegida`, `parque zoológico`, `reserva natural`, `pez tropical`, `insecto volador`.
- Sports: `partido de fútbol`, `campo de fútbol`, `equipo de fútbol`, `ropa deportiva`, `zapatillas de deporte`, `medalla de oro`.
- Arts: `obra de arte`, `obra de teatro`, `sala de cine`, `sala de conciertos`, `instrumento musical`, `serie de televisión`, `programa de radio`.
- Technology: `teléfono móvil`, `ordenador portátil`, `disco duro`, `memoria USB`, `tarjeta SIM`, `correo basura`, `red inalámbrica`, `red social`, `correo electrónico`, `sitio web`, `teléfono inteligente`.
- Education and work: `año escolar`, `curso académico`, `examen final`, `libro de texto`, `material escolar`, `patio de recreo`, `comedor escolar`, `trabajo en grupo`, `trabajo en equipo`, `horario de trabajo`, `reunión de trabajo`, `informe anual`, `oferta de empleo`, `entrevista de trabajo`.

## Borderline B1/B2 items for later review

These entries are correct Spanish, but their level is debatable. Do not move them without a cited CEFR source. If the A2 floor must stay at 1,200, each move needs an A2 replacement.

- Social and abstract: `igualdad de género`, `derechos humanos`, `libertad individual`, `responsabilidad social`, `bienestar social`, `desarrollo sostenible`, `calidad de vida`, `nivel de vida`, `estilo de vida`.
- Work: `convenio colectivo`, `baja laboral`, `jornada laboral`, `mercado laboral`, `salario mínimo`, `trabajo a distancia`, `horario flexible`, `ambiente laboral`, `lugar de trabajo`, `puesto de trabajo`, `trabajo temporal`.
- Health: `atención primaria`, `salud pública`, `personal sanitario`, `efecto secundario`, `dosis diaria`, `sala de urgencias`.
- Education: `educación secundaria`, `formación profesional`, `título universitario`, `expediente académico`, `transporte escolar`, `horario de clases`.
- Travel: `billete electrónico`, `equipaje facturado`, `vuelo internacional`, `vuelo nacional`, `vuelo nocturno`, `control de pasaportes`, `recogida de equipajes`, `alquiler de coches`, `cambio de moneda`, `tarjeta de crédito`, `seguro de viaje`, `puerta de embarque`.
- Environment: `efecto invernadero`, `calentamiento global`, `cambio climático`, `energía renovable`, `ave migratoria`, `granja escuela`.
- Technology and culture: `inteligencia artificial`, `realidad virtual`, `red social`, `correo electrónico`, `sitio web`, `teléfono inteligente`, `récord mundial`, `juego limpio`, `historia del arte`.

## Free collocations to review first

These are grammatical combinations rather than fixed lexical units. They are valid A2 chunks, but if the editorial policy wants fewer compounds, these should be replaced before lexical terms such as `tarjeta SIM` or `efecto invernadero`.

`pared blanca`, `nube negra`, `tiempo soleado`, `tiempo nublado`, `suelo de madera`, `planta alta`, `cuarto de invitados`, `carne de pollo`, `carne de cordero`, `arroz blanco`, `salsa de tomate`, `grupo de música`, `equipo de fútbol`, `película de terror`, `vida sana`.

## Recommendation

1. Keep the 189 compounds for now. They are correct, monolingual, and mostly useful A2 chunks.
2. Do not mass-reclassify them as B1 without a cited source.
3. If a later pass must reduce compound density, replace the free collocations first with single-word A2 entries.
4. Re-run `npm run build` and `npm run validate` after any such change.
