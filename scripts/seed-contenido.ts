/**
 * Script de seed: Sesiones, Contenido y Preguntas
 * Contenido basado en la Ley 63-17 de Movilidad, Transporte Terrestre,
 * Tránsito y Seguridad Vial de la República Dominicana, y en normativa
 * pública del INTRANT (Instituto Nacional de Tránsito y Transporte Terrestre).
 *
 * Fuentes verificadas (julio 2026):
 * - Ley 63-17 (texto oficial, wp.intrant.gob.do)
 * - Art. 268: límites de velocidad
 * - Art. 256 y 259: alcoholemia y procedimiento de prueba
 * - Reglamento No. 6-19 de Licencias de Conducir
 * - Portal INTRANT (intrant.gob.do) — categorías, requisitos, simulador oficial
 *
 * IMPORTANTE: este contenido es material de estudio de apoyo. El examen
 * oficial y la evaluación práctica son responsabilidad exclusiva del
 * INTRANT / instructoras de la fundación. Revisar y actualizar si la
 * normativa cambia.
 *
 * Ejecutar con:
 *   node --env-file=.env.local --experimental-strip-types scripts/seed-contenido.ts
 */

import connectDB from "../lib/db/mongoose.ts";
import Sesion from "../lib/models/Sesion.ts";
import Contenido from "../lib/models/Contenido.ts";
import Pregunta from "../lib/models/Pregunta.ts";
import type { ISesion } from "../lib/models/Sesion.ts";

async function main() {
  await connectDB();

  console.log("Limpiando contenido y preguntas existentes...");
  await Contenido.deleteMany({});
  await Pregunta.deleteMany({});
  // No borramos Sesion por si ya tiene referencias; usamos upsert por numero.

  // ---------------------------------------------------------------------
  // SESIONES
  // ---------------------------------------------------------------------
  const datosSesiones = [
    {
      numero: 1,
      titulo: "Marco legal e institucional",
      descripcion:
        "La Ley 63-17, las instituciones que regulan el tránsito en República Dominicana, y todo sobre la licencia de conducir.",
    },
    {
      numero: 2,
      titulo: "Normas de circulación",
      descripcion:
        "Límites de velocidad, señales de tránsito, derecho de vía, intersecciones y adelantamientos.",
    },
    {
      numero: 3,
      titulo: "Seguridad vial y conducción responsable",
      descripcion:
        "Alcohol y conducción, cinturón de seguridad, distancias de frenado, y qué hacer ante un accidente o un agente de tránsito.",
    },
  ];

  const sesiones: Record<number, ISesion> = {};

  for (const datos of datosSesiones) {
    const sesion = await Sesion.findOneAndUpdate(
      { numero: datos.numero },
      datos,
      { upsert: true, new: true },
    );
    sesiones[datos.numero] = sesion;
    console.log(`Sesión ${datos.numero} lista: ${sesion.titulo}`);
  }

  // ---------------------------------------------------------------------
  // CONTENIDO — SESIÓN 1: Marco legal e institucional
  // ---------------------------------------------------------------------
  await Contenido.create([
    {
      sesion_id: sesiones[1]._id,
      tipo: "texto",
      titulo: "¿Qué es la Ley 63-17?",
      orden: 1,
      duracion_minutos: 8,
      contenido_texto: `La Ley 63-17, de Movilidad, Transporte Terrestre, Tránsito y Seguridad Vial, fue promulgada el 21 de febrero de 2017. Es la norma que regula hoy todo lo relacionado con el tránsito en el país, y sustituyó por completo a la antigua Ley 241 de 1967, que ya no correspondía con la realidad del tránsito dominicano actual.

Esta ley no es solo un conjunto de reglas para conductores individuales: organiza todo el sistema de movilidad del país, desde el transporte público hasta el diseño de las vías, pasando por la seguridad vial, las licencias de conducir y las sanciones por infracciones.

Como conductora, lo que más te va a afectar directamente de esta ley son tres cosas: las normas de circulación (que veremos en la Sesión 2), las reglas de seguridad vial (Sesión 3), y todo lo relacionado con la licencia de conducir, que veremos a continuación en esta misma sesión.

Un dato importante: la ley tiene 360 artículos, y el último de ellos deroga formalmente la vieja Ley 241. Esto significa que si en algún momento escuchas hablar de "la Ley 241", esa ya no es la norma vigente — es la Ley 63-17 la que aplica hoy.`,
    },
    {
      sesion_id: sesiones[1]._id,
      tipo: "texto",
      titulo: "INTRANT y DIGESETT: quién hace qué",
      orden: 2,
      duracion_minutos: 7,
      contenido_texto: `La Ley 63-17 creó el INTRANT (Instituto Nacional de Tránsito y Transporte Terrestre) como el organismo rector de todo lo relacionado con movilidad y tránsito en el país. Es un organismo descentralizado del Estado, adscrito al Ministerio de Obras Públicas y Comunicaciones.

¿Qué hace el INTRANT en la práctica?
- Expide las licencias de conducir de todas las categorías.
- Diseña y regula las políticas de movilidad y seguridad vial a nivel nacional.
- Certifica las revisiones técnicas vehiculares.
- Define los límites de velocidad, en coordinación con el Ministerio de Obras Públicas.
- Mantiene un simulador oficial de examen teórico, disponible en línea, que cualquier aspirante puede usar para practicar antes de presentarse a la evaluación real.

Por otro lado está la DIGESETT (Dirección General de Seguridad de Tránsito y Transporte Terrestre), que es la agencia encargada de la fiscalización en la vía pública — son los agentes que ves dirigiendo el tránsito, deteniendo vehículos, y levantando actas de infracción cuando ocurre un accidente o una violación a la ley.

En resumen, una forma simple de recordarlo: el INTRANT regula y otorga las licencias; la DIGESETT fiscaliza y hace cumplir la ley en la calle.`,
    },
    {
      sesion_id: sesiones[1]._id,
      tipo: "texto",
      titulo: "La licencia de conducir: categorías y requisitos",
      orden: 3,
      duracion_minutos: 10,
      contenido_texto: `En República Dominicana, las licencias de conducir se clasifican por categorías numéricas, no por letras como en algunos otros países. Esto es un punto donde mucha gente se confunde, así que préstale atención:

- Categoría 01: motocicletas y vehículos de dos o tres ruedas. Se puede obtener desde los 16 años.
- Categoría 02: vehículos livianos (carros particulares). Es la categoría que la mayoría de nuestras alumnas va a tramitar.
- Categoría 03: vehículos pesados como minibuses, autobuses con menos de 40 pasajeros, trolebuses y camiones de dos ejes. Requiere ser mayor de 21 años.
- Categoría 04: vehículos de mayor dimensión — autobuses de más de 40 pasajeros, patanas y camiones de tres o más ejes. Requiere ser mayor de 24 años.

Antes de obtener la licencia definitiva, todo aspirante mayor de 16 años debe tramitar primero un Permiso de Aprendizaje, que te autoriza a practicar conducción, siempre acompañada de una persona mayor de edad con licencia vigente.

El proceso completo para obtener la licencia de categoría 02 (la más común) incluye, en este orden:
1. Evaluación psicofísica (vista, coordinación, reflejos) en un centro médico autorizado como CEMECO.
2. Charla de educación vial.
3. Examen teórico — sobre esto trata justamente el contenido de esta aula virtual.
4. Examen práctico, en carretera.
5. Registro de huella, firma digital y fotografía.

Las licencias tienen una vigencia de 4 años para la mayoría de las personas, aunque a partir de los 65 años la renovación pasa a ser cada 2 años.`,
    },
    {
      sesion_id: sesiones[1]._id,
      tipo: "texto",
      titulo: "Documentos obligatorios al conducir",
      orden: 4,
      duracion_minutos: 5,
      contenido_texto: `La Ley 63-17 es clara en un punto: todo conductor debe portar su licencia de conducir de la categoría correspondiente al vehículo que maneja, en todo momento que circule por la vía pública. No basta con tenerla en casa — debe estar contigo dentro del vehículo.

Además de la licencia, como conductora es tu responsabilidad asegurarte de que el vehículo tenga al día:
- La matrícula del vehículo.
- El marbete (la calcomanía que certifica que el vehículo pasó su revisión/pago correspondiente).

Circular con la placa suspendida, cancelada, vencida, o sin el marbete renovado, es una infracción bajo la ley — y puede resultar en la retención temporal del vehículo por parte de la DIGESETT, además de las sanciones económicas correspondientes.

Un consejo práctico para el día a día: revisa la fecha de vencimiento de tu licencia y del marbete de tu vehículo con anticipación. Muchas infracciones no ocurren por mala conducción, sino simplemente por descuido administrativo — algo completamente evitable.`,
    },
  ]);

  // ---------------------------------------------------------------------
  // CONTENIDO — SESIÓN 2: Normas de circulación
  // ---------------------------------------------------------------------
  await Contenido.create([
    {
      sesion_id: sesiones[2]._id,
      tipo: "texto",
      titulo: "Límites de velocidad por zona",
      orden: 1,
      duracion_minutos: 8,
      contenido_texto: `El Artículo 268 de la Ley 63-17 establece los límites de velocidad que aplican cuando no hay una señalización específica que indique otra cosa. Estos son los límites que debes memorizar bien, porque son de los temas más preguntados en cualquier evaluación de tránsito:

- Zona urbana residencial: 30 km/h
- Avenidas (dentro de zona urbana): 60 km/h
- Zona rural: 60 km/h
- Zona escolar (escuelas, colegios, universidades, y también iglesias y cementerios): 20 km/h
- Túneles, elevados y pasos a desnivel: 60 km/h
- Carreteras, autopistas y autovías: hasta 120 km/h (el límite exacto lo define el Ministerio de Obras Públicas según cada vía)
- Estaciones de peaje, sentido de pago: 10 km/h
- Estaciones de peaje, sentido de no pago: 40 km/h

Dato importante: donde SÍ existe señalización vial indicando un límite distinto, esa señalización tiene prioridad — estos números del Artículo 268 aplican solo cuando no hay señal visible.

Los vehículos de uso escolar tienen además una restricción propia: no pueden circular a más de 50 km/h, sin importar la zona.

Recuerda también que la velocidad debe ajustarse siempre a las condiciones reales de la vía — lluvia, tráfico, visibilidad — incluso si el límite legal permite ir más rápido. Conducir "al límite" cuando las condiciones no lo permiten sigue siendo una conducción riesgosa.`,
    },
    {
      sesion_id: sesiones[2]._id,
      tipo: "texto",
      titulo: "Señales de tránsito",
      orden: 2,
      duracion_minutos: 9,
      contenido_texto: `Las señales de tránsito se dividen en tres grandes grupos, y reconocerlas rápido es una de las habilidades más importantes al conducir:

**Señales verticales** — son los letreros que ves a los lados de la vía. Se agrupan por color y forma:
- Rojas (círculo u octágono): prohibición o alto obligatorio. El octágono rojo de "PARE" exige detención total, no una simple reducción de velocidad.
- Amarillas (rombo): advertencia o peligro adelante — curva, cruce de peatones, zona escolar, etc.
- Azules (círculo o rectángulo): información u obligación, como direcciones permitidas o el propio límite de velocidad.
- Verdes: información de ubicación o dirección.

**Señales horizontales** — son las líneas y marcas pintadas sobre el pavimento:
- Línea continua: no se debe cruzar ni adelantar.
- Línea discontinua: se permite cruzar con precaución cuando es seguro hacerlo.
- Líneas amarillas dobles: separan sentidos opuestos de circulación.

**Semáforos:**
- Rojo: detención total obligatoria.
- Amarillo: prepararse para detenerse, no acelerar para "ganarle" al semáforo.
- Verde: se puede continuar, cediendo el paso a peatones y vehículos que ya estén cruzando la intersección.

Un principio general útil: ante cualquier duda sobre quién tiene el derecho de vía en una intersección sin semáforo ni agente presente, la precaución y la cesión del paso siempre son la opción más segura, incluso si técnicamente "te toca a ti" pasar primero.`,
    },
    {
      sesion_id: sesiones[2]._id,
      tipo: "texto",
      titulo: "Derecho de vía e intersecciones",
      orden: 3,
      duracion_minutos: 7,
      contenido_texto: `El derecho de vía determina quién tiene prioridad para circular en una situación donde dos o más vehículos (o un vehículo y un peatón) podrían entrar en conflicto. Estas son las reglas generales más importantes:

1. **Peatones en paso peatonal:** siempre tienen prioridad sobre los vehículos, incluso cuando el conductor tiene la luz verde, si el peatón ya inició el cruce legalmente.

2. **Intersecciones sin semáforo ni señal de PARE:** generalmente cede el paso quien llega después, o en caso de llegar al mismo tiempo, cede el paso el vehículo que viene por la izquierda.

3. **Vehículos de emergencia** (ambulancias, bomberos, policía con sirena activada): tienen prioridad absoluta sobre cualquier otro vehículo. Debes ceder el paso moviéndote hacia la derecha y deteniéndote si es necesario.

4. **Rotondas/glorietas:** el vehículo que ya está circulando dentro de la rotonda tiene prioridad sobre el que intenta entrar.

5. **Virajes (giros):** un vehículo que va a girar debe ceder el paso a los vehículos que vienen de frente en línea recta y a los peatones que estén cruzando.

Un error común de conductores nuevos es asumir que "tener el derecho de vía" significa que se puede avanzar sin mirar. En la práctica, tener el derecho de vía no te exime de conducir con precaución — si otro conductor no lo respeta, tu responsabilidad sigue siendo evitar el accidente si está en tus manos hacerlo.`,
    },
    {
      sesion_id: sesiones[2]._id,
      tipo: "texto",
      titulo: "Adelantamiento y cambio de carril",
      orden: 4,
      duracion_minutos: 6,
      contenido_texto: `Adelantar a otro vehículo es una de las maniobras donde ocurren más accidentes graves, así que estas reglas son esenciales:

- Nunca adelantes en una curva, en la cima de una loma, o en cualquier tramo donde no tengas visibilidad completa del carril contrario.
- Nunca adelantes donde la línea horizontal es continua — esa línea indica precisamente que no hay visibilidad segura para hacerlo.
- Antes de adelantar, usa la luz direccional, verifica tus espejos y el punto ciego, y asegúrate de tener espacio suficiente para completar la maniobra y regresar a tu carril con margen.
- No se debe adelantar en intersecciones, cruces de peatones, ni cerca de zonas escolares.
- Al ser adelantada por otro vehículo, mantén tu velocidad y carril — acelerar para "no dejarte pasar" es una causa común de accidentes.

Para cambios de carril normales (sin adelantamiento), la regla es la misma en esencia: señaliza con anticipación, verifica el espejo y el punto ciego, y solo cambia de carril cuando tengas espacio seguro. El punto ciego es el área que ni el espejo retrovisor ni los laterales cubren completamente — por eso es indispensable girar brevemente la cabeza para confirmar antes de cambiar de carril.`,
    },
  ]);

  // ---------------------------------------------------------------------
  // CONTENIDO — SESIÓN 3: Seguridad vial y conducción responsable
  // ---------------------------------------------------------------------
  await Contenido.create([
    {
      sesion_id: sesiones[3]._id,
      tipo: "texto",
      titulo: "Alcohol y conducción",
      orden: 1,
      duracion_minutos: 8,
      contenido_texto: `La Ley 63-17 prohíbe expresamente conducir en estado de embriaguez, y también prohíbe ingerir bebidas alcohólicas mientras se transita por la vía pública (Artículo 256).

Los límites legales de alcohol en sangre en República Dominicana son:
- 0.5 gramos por litro de sangre, para conductores particulares.
- 0.2 gramos por litro de sangre, para choferes de transporte público o vehículos pesados.

Superar estos límites se considera una infracción grave, con sanciones que incluyen multas de cinco a diez salarios mínimos, suspensión de la licencia, y hasta la retención del vehículo.

Cuando un agente de la DIGESETT solicita una prueba de alcoholemia, el conductor tiene la obligación de cooperar. Si el resultado es positivo, el agente puede mantener al conductor bajo vigilancia hasta por cuatro horas, tiempo pensado para que el nivel de alcohol baje lo suficiente como para retomar la conducción sin riesgo. Si hay un familiar o conocido que pueda responsabilizarse y llevarte a tu destino, el agente puede permitirlo, liberándote de la retención.

Más allá de lo legal, el punto central de esta sesión es este: la recomendación de seguridad vial, no solo en República Dominicana sino a nivel mundial, siempre es tasa cero. El límite legal marca dónde empieza la sanción, no dónde empieza el riesgo — la capacidad de reacción y de toma de decisiones ya se ve afectada con cantidades de alcohol menores a los límites legales permitidos.`,
    },
    {
      sesion_id: sesiones[3]._id,
      tipo: "texto",
      titulo: "Cinturón de seguridad y elementos de protección",
      orden: 2,
      duracion_minutos: 6,
      contenido_texto: `El cinturón de seguridad es, junto con la velocidad adecuada, uno de los factores más determinantes en si un accidente resulta en una lesión leve o en una fatalidad. Su uso correcto:

- El cinturón debe pasar por encima del hombro (nunca por debajo del brazo) y por la cadera (nunca sobre el abdomen).
- Debe estar ajustado, sin holgura — un cinturón flojo reduce significativamente su efectividad en un impacto.
- El asiento debe estar ajustado a una distancia y altura que te permita buena visibilidad, control cómodo del volante, y que las piernas alcancen bien los pedales.

Los espejos retrovisores deben ajustarse a la altura de tus ojos antes de comenzar a manejar, no después.

En el caso de las motocicletas, el uso del casco es obligatorio para el conductor y cualquier pasajero, sin excepciones.

Como principio general de seguridad preventiva —una idea que verás repetida en distintas formas durante tu formación— tres hábitos reducen dramáticamente el riesgo al conducir: la observación constante (mirar lejos, revisar espejos, girar la cabeza para el punto ciego), la anticipación (estar alerta a lo que podría pasar, no solo a lo que ya está pasando), y mantener siempre una distancia de seguridad prudente con el vehículo de adelante.`,
    },
    {
      sesion_id: sesiones[3]._id,
      tipo: "texto",
      titulo: "Distancias de seguridad y frenado",
      orden: 3,
      duracion_minutos: 7,
      contenido_texto: `La distancia total que necesita un vehículo para detenerse por completo se compone de dos partes:

1. **Distancia de reacción:** lo que el vehículo avanza mientras el conductor percibe el peligro y mueve el pie al freno. Depende de tu tiempo de reacción, que empeora con cansancio, distracción, o uso del celular.

2. **Distancia de frenado:** lo que el vehículo avanza desde que se pisa el freno hasta detenerse por completo. Depende de la velocidad, el estado de las gomas, el peso del vehículo y las condiciones de la vía (mojada, con grava, etc.).

Una forma práctica y muy usada para mantener distancia segura con el vehículo de adelante es la "regla de los 2 segundos" (algunos instructores recomiendan ampliarla a 3 segundos en condiciones de lluvia o poca visibilidad): cuando el vehículo de adelante pasa por un punto fijo de la vía (un poste, una señal), cuenta mentalmente "mil uno, mil dos" — si llegas a ese mismo punto antes de terminar de contar, estás demasiado cerca.

Esta distancia se vuelve todavía más importante a mayor velocidad: el espacio que necesitas para frenar no crece de forma proporcional a la velocidad, sino más rápido — ir el doble de rápido no significa que necesites el doble de espacio para frenar, sino considerablemente más.`,
    },
    {
      sesion_id: sesiones[3]._id,
      tipo: "texto",
      titulo: "Qué hacer ante un accidente o un agente de tránsito",
      orden: 4,
      duracion_minutos: 6,
      contenido_texto: `Si te ves involucrada en un accidente de tránsito, sin importar qué tan menor parezca:

1. Mantén la calma. Verifica primero si hay personas heridas — la seguridad de las personas siempre va antes que la del vehículo.
2. Si es seguro hacerlo y no hay heridos graves, mueve los vehículos para no obstruir el tránsito, después de tomar fotos de la posición original si es posible.
3. Nunca abandones el lugar del accidente — hacerlo puede convertir una infracción menor en un problema legal mucho más serio.
4. Contacta a la DIGESETT o a la autoridad de tránsito correspondiente para que levante el acta oficial.
5. Intercambia información con la otra parte: nombre, licencia, matrícula, y de ser posible, información del seguro.

Cuando un agente de tránsito te indica que te detengas:
- Detente en un lugar seguro, lo más pronto posible, con las luces direccionales si es de noche o hay poca visibilidad.
- Ten a mano tu licencia de conducir y los documentos del vehículo.
- Sé respetuosa y cooperativa — los agentes de la DIGESETT tienen la facultad legal de detener e inspeccionar vehículos, y de solicitar documentación cuando lo consideren necesario.
- Si te solicitan una prueba de alcoholemia, tienes la obligación de cooperar, como vimos en el contenido sobre alcohol y conducción.

Un último punto importante: negarte a colaborar con un agente de tránsito, o intentar evadir un control, generalmente empeora la situación legal, incluso cuando no habías cometido ninguna infracción de fondo.`,
    },
  ]);

  console.log("Contenido de las 3 sesiones creado.");

  // ---------------------------------------------------------------------
  // PREGUNTAS — SESIÓN 1 (20 preguntas)
  // ---------------------------------------------------------------------
  await Pregunta.create([
    {
      sesion_id: sesiones[1]._id,
      enunciado: "¿En qué año fue promulgada la Ley 63-17?",
      opciones: ["2015", "2017", "2019", "2021"],
      respuesta_correcta: 1,
    },
    {
      sesion_id: sesiones[1]._id,
      enunciado: "¿Qué ley fue derogada (sustituida) por la Ley 63-17?",
      opciones: ["Ley 176-07", "Ley 42-08", "Ley 241 de 1967", "Ley 12-07"],
      respuesta_correcta: 2,
    },
    {
      sesion_id: sesiones[1]._id,
      enunciado:
        "¿Cuál es el organismo rector nacional de movilidad y tránsito en República Dominicana?",
      opciones: [
        "DIGESETT",
        "INTRANT",
        "CODINTRANT",
        "Ministerio de Interior y Policía",
      ],
      respuesta_correcta: 1,
    },
    {
      sesion_id: sesiones[1]._id,
      enunciado: "¿A qué institución está adscrito el INTRANT?",
      opciones: [
        "Ministerio de Obras Públicas y Comunicaciones",
        "Ministerio de Interior y Policía",
        "Procuraduría General de la República",
        "Ministerio de Educación",
      ],
      respuesta_correcta: 0,
    },
    {
      sesion_id: sesiones[1]._id,
      enunciado:
        "¿Cuál institución es responsable de fiscalizar el tránsito en la vía pública?",
      opciones: ["INTRANT", "CODINTRANT", "DIGESETT", "OPSEVI"],
      respuesta_correcta: 2,
    },
    {
      sesion_id: sesiones[1]._id,
      enunciado:
        "¿Qué categoría de licencia corresponde a un vehículo liviano (carro particular)?",
      opciones: [
        "Categoría 01",
        "Categoría 02",
        "Categoría 03",
        "Categoría 04",
      ],
      respuesta_correcta: 1,
    },
    {
      sesion_id: sesiones[1]._id,
      enunciado:
        "¿Desde qué edad se puede obtener una licencia de categoría 01 (motocicletas)?",
      opciones: ["14 años", "16 años", "18 años", "21 años"],
      respuesta_correcta: 1,
    },
    {
      sesion_id: sesiones[1]._id,
      enunciado: "¿Qué tipo de vehículos autoriza conducir la categoría 03?",
      opciones: [
        "Motocicletas únicamente",
        "Vehículos livianos particulares",
        "Minibuses, autobuses de menos de 40 pasajeros y camiones de dos ejes",
        "Bicicletas y patinetas",
      ],
      respuesta_correcta: 2,
    },
    {
      sesion_id: sesiones[1]._id,
      enunciado: "¿Cuál es la edad mínima requerida para la categoría 04?",
      opciones: ["18 años", "21 años", "24 años", "27 años"],
      respuesta_correcta: 2,
    },
    {
      sesion_id: sesiones[1]._id,
      enunciado:
        "Antes de obtener la licencia definitiva, ¿qué documento debe tramitar primero un aspirante?",
      opciones: [
        "Certificado de no antecedentes penales",
        "Permiso de Aprendizaje",
        "Licencia internacional",
        "Marbete provisional",
      ],
      respuesta_correcta: 1,
    },
    {
      sesion_id: sesiones[1]._id,
      enunciado:
        "Con el Permiso de Aprendizaje, ¿bajo qué condición puede practicar conducción un aspirante?",
      opciones: [
        "Solo, sin restricciones",
        "Acompañado de cualquier persona, tenga o no licencia",
        "Acompañado de una persona mayor de edad con licencia vigente",
        "Solo dentro de un circuito cerrado autorizado por el INTRANT",
      ],
      respuesta_correcta: 2,
    },
    {
      sesion_id: sesiones[1]._id,
      enunciado:
        "¿Cuál de estos NO forma parte del proceso para obtener la licencia de categoría 02?",
      opciones: [
        "Evaluación psicofísica",
        "Charla de educación vial",
        "Examen teórico y práctico",
        "Entrevista con un juez de tránsito",
      ],
      respuesta_correcta: 3,
    },
    {
      sesion_id: sesiones[1]._id,
      enunciado:
        "¿Cada cuánto tiempo debe renovarse una licencia de conducir, en general?",
      opciones: ["Cada 2 años", "Cada 4 años", "Cada 6 años", "Cada 10 años"],
      respuesta_correcta: 1,
    },
    {
      sesion_id: sesiones[1]._id,
      enunciado:
        "A partir de qué edad la renovación de la licencia pasa a ser cada 2 años en vez de cada 4",
      opciones: ["55 años", "60 años", "65 años", "70 años"],
      respuesta_correcta: 2,
    },
    {
      sesion_id: sesiones[1]._id,
      enunciado:
        "¿Qué documento acredita legalmente a una persona para conducir un vehículo de motor?",
      opciones: [
        "El marbete",
        "La matrícula del vehículo",
        "La licencia de conducir",
        "El seguro vehicular",
      ],
      respuesta_correcta: 2,
    },
    {
      sesion_id: sesiones[1]._id,
      enunciado:
        "¿Qué puede pasar si un vehículo circula con la placa suspendida, cancelada o vencida?",
      opciones: [
        "Nada, es solo una falta administrativa sin consecuencia",
        "La DIGESETT puede proceder a la retención temporal del vehículo",
        "Solo se aplica una advertencia verbal",
        "Se anula automáticamente el seguro del vehículo",
      ],
      respuesta_correcta: 1,
    },
    {
      sesion_id: sesiones[1]._id,
      enunciado: "¿Qué es el marbete de un vehículo?",
      opciones: [
        "El número de chasis",
        "La calcomanía que certifica revisión/pago correspondiente del vehículo",
        "El seguro obligatorio",
        "La licencia del conductor",
      ],
      respuesta_correcta: 1,
    },
    {
      sesion_id: sesiones[1]._id,
      enunciado:
        "¿Dónde puede una persona practicar gratis antes de presentar el examen teórico oficial?",
      opciones: [
        "No existe forma de practicar antes del examen",
        "En el simulador oficial del INTRANT en línea",
        "Solo en las oficinas físicas del INTRANT",
        "A través de un abogado especializado",
      ],
      respuesta_correcta: 1,
    },
    {
      sesion_id: sesiones[1]._id,
      enunciado:
        "¿Qué institución expide las licencias de conducir en República Dominicana?",
      opciones: [
        "DIGESETT",
        "INTRANT",
        "Policía Nacional",
        "Ministerio de Interior y Policía",
      ],
      respuesta_correcta: 1,
    },
    {
      sesion_id: sesiones[1]._id,
      enunciado: "¿Cuántos artículos tiene en total la Ley 63-17?",
      opciones: ["180", "241", "300", "360"],
      respuesta_correcta: 3,
    },
  ]);

  // ---------------------------------------------------------------------
  // PREGUNTAS — SESIÓN 2 (20 preguntas)
  // ---------------------------------------------------------------------
  await Pregunta.create([
    {
      sesion_id: sesiones[2]._id,
      enunciado:
        "Según el Artículo 268 de la Ley 63-17, ¿cuál es el límite de velocidad en zona urbana residencial?",
      opciones: ["20 km/h", "30 km/h", "50 km/h", "60 km/h"],
      respuesta_correcta: 1,
    },
    {
      sesion_id: sesiones[2]._id,
      enunciado:
        "¿Cuál es el límite de velocidad en avenidas dentro de zona urbana?",
      opciones: ["30 km/h", "40 km/h", "60 km/h", "80 km/h"],
      respuesta_correcta: 2,
    },
    {
      sesion_id: sesiones[2]._id,
      enunciado: "¿Cuál es el límite de velocidad en zona escolar?",
      opciones: ["10 km/h", "20 km/h", "30 km/h", "40 km/h"],
      respuesta_correcta: 1,
    },
    {
      sesion_id: sesiones[2]._id,
      enunciado:
        "¿Cuál es el límite de velocidad en zona rural, sin señalización específica?",
      opciones: ["40 km/h", "50 km/h", "60 km/h", "80 km/h"],
      respuesta_correcta: 2,
    },
    {
      sesion_id: sesiones[2]._id,
      enunciado:
        "¿Cuál es el límite máximo de velocidad en autopistas y autovías?",
      opciones: ["80 km/h", "100 km/h", "120 km/h", "150 km/h"],
      respuesta_correcta: 2,
    },
    {
      sesion_id: sesiones[2]._id,
      enunciado:
        "En una estación de peaje, ¿cuál es el límite en el sentido de pago?",
      opciones: ["10 km/h", "20 km/h", "40 km/h", "60 km/h"],
      respuesta_correcta: 0,
    },
    {
      sesion_id: sesiones[2]._id,
      enunciado:
        "¿Cuál es el límite de velocidad máximo para un vehículo de uso escolar, en cualquier zona?",
      opciones: ["30 km/h", "40 km/h", "50 km/h", "60 km/h"],
      respuesta_correcta: 2,
    },
    {
      sesion_id: sesiones[2]._id,
      enunciado:
        "Si existe una señal de tránsito visible con un límite distinto al del Artículo 268, ¿cuál aplica?",
      opciones: [
        "Siempre el del Artículo 268",
        "La señal visible tiene prioridad",
        "El conductor elige el que prefiera",
        "Ninguno, se debe circular a la velocidad que se considere segura",
      ],
      respuesta_correcta: 1,
    },
    {
      sesion_id: sesiones[2]._id,
      enunciado: "Una señal vertical roja en forma de octágono ('PARE') exige:",
      opciones: [
        "Reducir la velocidad, sin necesidad de detenerse",
        "Detención total obligatoria",
        "Ceder el paso solo si hay otro vehículo",
        "Tocar bocina antes de continuar",
      ],
      respuesta_correcta: 1,
    },
    {
      sesion_id: sesiones[2]._id,
      enunciado:
        "Una señal vertical amarilla en forma de rombo generalmente indica:",
      opciones: [
        "Prohibición",
        "Advertencia o peligro adelante",
        "Información turística",
        "Obligación",
      ],
      respuesta_correcta: 1,
    },
    {
      sesion_id: sesiones[2]._id,
      enunciado:
        "¿Qué significa una línea horizontal continua en el pavimento?",
      opciones: [
        "Se puede cruzar con precaución",
        "No se debe cruzar ni adelantar",
        "Indica el carril preferencial",
        "Solo aplica de noche",
      ],
      respuesta_correcta: 1,
    },
    {
      sesion_id: sesiones[2]._id,
      enunciado: "En un semáforo en amarillo, el conductor debe:",
      opciones: [
        "Acelerar para cruzar antes del rojo",
        "Prepararse para detenerse",
        "Detenerse solo si hay otro vehículo detrás",
        "Ignorarlo si no hay agentes de tránsito presentes",
      ],
      respuesta_correcta: 1,
    },
    {
      sesion_id: sesiones[2]._id,
      enunciado:
        "En un paso peatonal, si un peatón ya inició el cruce legalmente, ¿quién tiene prioridad?",
      opciones: [
        "El vehículo, si tiene luz verde",
        "El peatón, siempre",
        "Quien haya llegado primero",
        "El vehículo más grande",
      ],
      respuesta_correcta: 1,
    },
    {
      sesion_id: sesiones[2]._id,
      enunciado:
        "En una intersección sin semáforo ni señal de PARE, si dos vehículos llegan al mismo tiempo, ¿quién cede el paso?",
      opciones: [
        "El vehículo que viene por la derecha",
        "El vehículo que viene por la izquierda",
        "El vehículo más nuevo",
        "Ninguno, ambos avanzan a la vez",
      ],
      respuesta_correcta: 1,
    },
    {
      sesion_id: sesiones[2]._id,
      enunciado:
        "Ante un vehículo de emergencia con sirena activada, el conductor debe:",
      opciones: [
        "Ignorarlo si va a alta velocidad",
        "Acelerar para despejar la vía más rápido",
        "Moverse hacia la derecha y ceder el paso, deteniéndose si es necesario",
        "Detenerse en el carril donde esté, sin moverse",
      ],
      respuesta_correcta: 2,
    },
    {
      sesion_id: sesiones[2]._id,
      enunciado: "En una rotonda o glorieta, ¿quién tiene prioridad?",
      opciones: [
        "El vehículo que intenta entrar",
        "El vehículo que ya está circulando dentro de la rotonda",
        "El vehículo más grande",
        "Depende de quién toque la bocina primero",
      ],
      respuesta_correcta: 1,
    },
    {
      sesion_id: sesiones[2]._id,
      enunciado:
        "¿En cuál de estas situaciones NUNCA se debe adelantar a otro vehículo?",
      opciones: [
        "En una recta con buena visibilidad",
        "En una curva sin visibilidad del carril contrario",
        "En una vía de dos carriles por sentido",
        "Al superar un vehículo mucho más lento",
      ],
      respuesta_correcta: 1,
    },
    {
      sesion_id: sesiones[2]._id,
      enunciado:
        "Antes de cambiar de carril, además de mirar el espejo, se debe:",
      opciones: [
        "Acelerar primero para ganar espacio",
        "Verificar el punto ciego girando brevemente la cabeza",
        "Tocar bocina para avisar",
        "Encender las luces altas",
      ],
      respuesta_correcta: 1,
    },
    {
      sesion_id: sesiones[2]._id,
      enunciado: "Si otro vehículo te está adelantando, ¿qué debes hacer?",
      opciones: [
        "Acelerar para no dejarte pasar",
        "Mantener tu velocidad y carril",
        "Frenar bruscamente",
        "Cambiar de carril inmediatamente",
      ],
      respuesta_correcta: 1,
    },
    {
      sesion_id: sesiones[2]._id,
      enunciado:
        "¿Dónde está prohibido adelantar, además de curvas sin visibilidad?",
      opciones: [
        "En autopistas de varios carriles",
        "En intersecciones y cruces de peatones",
        "En vías rurales rectas",
        "En avenidas con buena señalización",
      ],
      respuesta_correcta: 1,
    },
  ]);

  // ---------------------------------------------------------------------
  // PREGUNTAS — SESIÓN 3 (20 preguntas)
  // ---------------------------------------------------------------------
  await Pregunta.create([
    {
      sesion_id: sesiones[3]._id,
      enunciado:
        "¿Cuál es el límite legal de alcohol en sangre para conductores particulares en República Dominicana?",
      opciones: [
        "0.2 gramos por litro",
        "0.5 gramos por litro",
        "0.8 gramos por litro",
        "1.0 gramo por litro",
      ],
      respuesta_correcta: 1,
    },
    {
      sesion_id: sesiones[3]._id,
      enunciado:
        "¿Cuál es el límite legal de alcohol en sangre para choferes de transporte público o vehículos pesados?",
      opciones: [
        "0.0 gramos por litro",
        "0.2 gramos por litro",
        "0.5 gramos por litro",
        "0.8 gramos por litro",
      ],
      respuesta_correcta: 1,
    },
    {
      sesion_id: sesiones[3]._id,
      enunciado:
        "¿Qué artículo de la Ley 63-17 prohíbe conducir en estado de embriaguez?",
      opciones: [
        "Artículo 189",
        "Artículo 256",
        "Artículo 268",
        "Artículo 321",
      ],
      respuesta_correcta: 1,
    },
    {
      sesion_id: sesiones[3]._id,
      enunciado:
        "Si un conductor da positivo en la prueba de alcoholemia, ¿por cuánto tiempo puede ser mantenido bajo vigilancia?",
      opciones: [
        "Hasta 1 hora",
        "Hasta 2 horas",
        "Hasta 4 horas",
        "Hasta 24 horas",
      ],
      respuesta_correcta: 2,
    },
    {
      sesion_id: sesiones[3]._id,
      enunciado:
        "Cuando un agente de la DIGESETT solicita una prueba de alcoholemia, el conductor:",
      opciones: [
        "Puede negarse sin ninguna consecuencia",
        "Tiene la obligación de cooperar",
        "Solo debe cooperar si hubo un accidente",
        "Puede exigir un abogado antes de la prueba",
      ],
      respuesta_correcta: 1,
    },
    {
      sesion_id: sesiones[3]._id,
      enunciado:
        "Desde el punto de vista de seguridad vial (más allá del límite legal), ¿cuál es la recomendación general sobre alcohol y conducción?",
      opciones: [
        "Se puede beber hasta el límite legal sin ningún riesgo",
        "La recomendación de seguridad es tasa cero",
        "Solo es riesgoso superar el doble del límite legal",
        "El riesgo depende únicamente del peso corporal",
      ],
      respuesta_correcta: 1,
    },
    {
      sesion_id: sesiones[3]._id,
      enunciado:
        "¿Por dónde debe pasar correctamente la banda diagonal del cinturón de seguridad?",
      opciones: [
        "Por debajo del brazo",
        "Por encima del hombro",
        "Por el cuello directamente",
        "No importa la posición, solo que esté abrochado",
      ],
      respuesta_correcta: 1,
    },
    {
      sesion_id: sesiones[3]._id,
      enunciado: "¿Cuándo se deben ajustar los espejos retrovisores?",
      opciones: [
        "Después de empezar a manejar",
        "Antes de comenzar a manejar",
        "Solo si va a llover",
        "No es necesario ajustarlos nunca",
      ],
      respuesta_correcta: 1,
    },
    {
      sesion_id: sesiones[3]._id,
      enunciado:
        "¿Es obligatorio el uso del casco para el pasajero de una motocicleta?",
      opciones: [
        "No, solo para el conductor",
        "Sí, para el conductor y cualquier pasajero",
        "Solo en carretera, no en zona urbana",
        "Solo para menores de edad",
      ],
      respuesta_correcta: 1,
    },
    {
      sesion_id: sesiones[3]._id,
      enunciado:
        "La distancia total de detención de un vehículo se compone de la distancia de reacción y la distancia de:",
      opciones: ["Aceleración", "Frenado", "Visibilidad", "Adelantamiento"],
      respuesta_correcta: 1,
    },
    {
      sesion_id: sesiones[3]._id,
      enunciado:
        "¿Qué factor empeora la distancia de reacción de un conductor?",
      opciones: [
        "Tener las gomas nuevas",
        "El cansancio o la distracción",
        "Circular en una vía ancha",
        "Tener el tanque de gasolina lleno",
      ],
      respuesta_correcta: 1,
    },
    {
      sesion_id: sesiones[3]._id,
      enunciado:
        "Según la 'regla de los 2 segundos', ¿cómo se determina si hay distancia segura con el vehículo de adelante?",
      opciones: [
        "Midiendo la distancia física en metros con la vista",
        "Contando el tiempo entre que el vehículo de adelante y el propio pasan por un mismo punto fijo",
        "Calculando la velocidad exacta en el velocímetro",
        "No existe forma práctica de calcularlo mientras se conduce",
      ],
      respuesta_correcta: 1,
    },
    {
      sesion_id: sesiones[3]._id,
      enunciado:
        "En condiciones de lluvia o poca visibilidad, ¿qué se recomienda hacer con la distancia de seguridad?",
      opciones: [
        "Reducirla para compensar la lentitud del tráfico",
        "Ampliarla, por ejemplo a 3 segundos o más",
        "Mantenerla igual siempre",
        "Solo importa la distancia si se va a más de 80 km/h",
      ],
      respuesta_correcta: 1,
    },
    {
      sesion_id: sesiones[3]._id,
      enunciado:
        "Ante un accidente de tránsito, ¿cuál debe ser la primera prioridad del conductor?",
      opciones: [
        "Mover el vehículo inmediatamente sin importar el estado de las personas",
        "Verificar si hay personas heridas",
        "Llamar primero al seguro antes que a cualquier autoridad",
        "Discutir la responsabilidad del accidente con la otra parte",
      ],
      respuesta_correcta: 1,
    },
    {
      sesion_id: sesiones[3]._id,
      enunciado:
        "¿Qué se debe hacer después de un accidente de tránsito, sin importar su gravedad?",
      opciones: [
        "Abandonar el lugar si no hay heridos graves",
        "Nunca abandonar el lugar del accidente",
        "Esperar solo si la otra parte lo pide",
        "Ir directamente a un taller antes que a la autoridad",
      ],
      respuesta_correcta: 1,
    },
    {
      sesion_id: sesiones[3]._id,
      enunciado:
        "¿Qué información se debe intercambiar con la otra parte involucrada en un accidente?",
      opciones: [
        "Solo el número de teléfono",
        "Nombre, licencia, matrícula y, de ser posible, información del seguro",
        "Ninguna, eso lo hace únicamente la autoridad",
        "Solo el nombre del seguro, nada más",
      ],
      respuesta_correcta: 1,
    },
    {
      sesion_id: sesiones[3]._id,
      enunciado:
        "Cuando un agente de tránsito indica detenerse, ¿qué se debe hacer primero?",
      opciones: [
        "Acelerar hasta encontrar un lugar que uno considere mejor",
        "Detenerse en un lugar seguro lo más pronto posible",
        "Preguntar el motivo antes de detenerse",
        "Bajar del vehículo inmediatamente antes de detenerlo por completo",
      ],
      respuesta_correcta: 1,
    },
    {
      sesion_id: sesiones[3]._id,
      enunciado:
        "¿Qué documentos se deben tener a mano al ser detenida por un agente de tránsito?",
      opciones: [
        "Solo la cédula de identidad",
        "Licencia de conducir y documentos del vehículo",
        "Ningún documento es necesario si no hubo infracción",
        "Solo el marbete del vehículo",
      ],
      respuesta_correcta: 1,
    },
    {
      sesion_id: sesiones[3]._id,
      enunciado:
        "¿Qué consecuencia suele tener negarse a colaborar o intentar evadir un control de tránsito?",
      opciones: [
        "Ninguna, si no se cometió ninguna infracción de fondo",
        "Generalmente empeora la situación legal del conductor",
        "Es un derecho garantizado del conductor",
        "Solo afecta si el conductor tiene licencia de categoría 01",
      ],
      respuesta_correcta: 1,
    },
    {
      sesion_id: sesiones[3]._id,
      enunciado:
        "¿Cuáles son los tres hábitos de conducción preventiva mencionados como reductores de riesgo?",
      opciones: [
        "Velocidad, potencia del motor y tamaño del vehículo",
        "Observación, anticipación y distancia de seguridad",
        "Uso del claxon, luces altas y aceleración",
        "Experiencia, suerte y clima",
      ],
      respuesta_correcta: 1,
    },
  ]);

  console.log("60 preguntas creadas (20 por sesión).");
  console.log("Seed de contenido completado con éxito.");
  process.exit(0);
}

main().catch((error) => {
  console.error("Error en el seed de contenido:", error);
  process.exit(1);
});
