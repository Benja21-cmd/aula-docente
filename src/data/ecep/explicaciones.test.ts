import { describe, expect, it } from "vitest";
import bancoLogistica from "./banco.json";
import bancoRrhh from "./rh/banco.json";
import bancoLyl from "./lyl/banco.json";
import bancoMat from "./mat/banco.json";
import bancoEb from "./eb/banco.json";
import bancoParvularia from "./ebs/parvularia/banco.json";
import bancoLenguaje from "./ebs/lenguaje/banco.json";
import bancoCienciasBasica from "./ebs/ciencias/banco.json";
import bancoMatematicaBasica from "./ebs/matematica/banco.json";
import bancoCiencias from "./ebs/ciencia-ciudadania-media/banco.json";
import bancoFrances from "./ebs/frances-media/banco.json";
import bancoFilosofia from "./ebs/filosofia-media/banco.json";
import bancoHistoria from "./ebs/historia-media/banco.json";
import bancoHistoriaBasica from "./ebs/historia/banco.json";
import bancoEdFisicaBasica from "./ebs/edfisica/banco.json";
import bancoFrancesBasica from "./ebs/frances/banco.json";
import bancoArtesBasica from "./ebs/artes/banco.json";
import bancoBiologia from "./ebs/biologia-media/banco.json";
import bancoFisica from "./ebs/fisica-media/banco.json";
import bancoQuimica from "./ebs/quimica-media/banco.json";
import bancoArtesVisuales from "./ebs/artes-visuales-media/banco.json";
import bancoCiudadana from "./ebs/educacion-ciudadana-media/banco.json";
import bancoTecnologia from "./ebs/tecnologia-media/banco.json";
import bancoEdFisica from "./ebs/edfisica-media/banco.json";
import bancoReligionCatolica from "./ebs/religion-catolica-media/banco.json";
import bancoReligionEvangelica from "./ebs/religion-evangelica-media/banco.json";
import bancoInglesBasica from "./ebs/ingles/banco.json";
import bancoIngles from "./ebs/ingles-media/banco.json";
import bancoMusica from "./ebs/musica-media/banco.json";
import bancoElectricidad from "./ebs/electricidad-tp/banco.json";
import bancoRefrigeracionClimatizacion from "./ebs/refrigeracion-climatizacion-tp/banco.json";
import bancoMetalurgiaExtractiva from "./ebs/metalurgia-extractiva-tp/banco.json";
import bancoAtencionEnfermeria from "./ebs/atencion-enfermeria-tp/banco.json";
import bancoAsistenciaGeologia from "./ebs/asistencia-geologia-tp/banco.json";
import bancoAgropecuariaPecuaria from "./ebs/agropecuaria-pecuaria-tp/banco.json";
import bancoAgropecuariaVitivinicola from "./ebs/agropecuaria-vitivinicola-tp/banco.json";
import bancoAcuicultura from "./ebs/acuicultura-tp/banco.json";
import bancoAgropecuariaAgricultura from "./ebs/agropecuaria-agricultura-tp/banco.json";
import bancoMecanicaIndustrial from "./ebs/mecanica-industrial-tp/banco.json";
import bancomecanicaDeAeronavesTp from "./ebs/mecanica-de-aeronaves-tp/banco.json";
import bancoMecanicaAutomotiz from "./ebs/mecanica-automotiz-tp/banco.json";
import bancoInstalacionesSanitarias from "./ebs/instalaciones-sanitarias-tp/banco.json";
import bancoGrafica from "./ebs/grafica-tp/banco.json";
import bancoGastronomia from "./ebs/gastronomia-tp/banco.json";
import bancoServiciosHoteleria from "./ebs/servicios-hoteleria-tp/banco.json";
import bancoForestal from "./ebs/forestal-tp/banco.json";
import bancoMinera from "./ebs/explotacion-minera-tp/banco.json";
import bancoAlimentos from "./ebs/alimentos-tp/banco.json";
import bancoElectronica from "./ebs/electronica-tp/banco.json";
import bancoContabilidad from "./ebs/contabilidad-tp/banco.json";
import bancoQuimicaIndustrial from "./ebs/quimica-industrial-tp/banco.json";
import bancoAtencionParvulos from "./ebs/atencion-parvulos-tp/banco.json";
import bancoConectividadRedes from "./ebs/conectividad-redes-tp/banco.json";
import bancoConstruccionesMetalicas from "./ebs/construcciones-metalicas-tp/banco.json";
import bancoConstruccion from "./ebs/construccion-tp/banco.json";
import bancoMuebles from "./ebs/muebles-terminaciones-madera-tp/banco.json";
import bancoDibujoTecnico from "./ebs/dibujo-tecnico-tp/banco.json";
import bancoMontajeIndustrial from "./ebs/montaje-industrial-tp/banco.json";
import bancoOperacionesPortuarias from "./ebs/operaciones-portuarias-tp/banco.json";
import bancoTripulanteNavesMercantes from "./ebs/tripulante-naves-mercantes-tp/banco.json";
import bancoPesqueria from "./ebs/pesqueria-tp/banco.json";
import bancoServiciosTurismo from "./ebs/servicios-turismo-tp/banco.json";
import bancoProgramacion from "./ebs/programacion-tp/banco.json";
import bancoDeaEspecial from "./ebs/dea-especial/banco.json";
import bancoDiscapacidadIntelectual from "./ebs/discapacidad-intelectual/banco.json";
import bancoDiscapacidadAuditiva from "./ebs/discapacidad-auditiva/banco.json";
import bancoDiscapacidadVisual from "./ebs/discapacidad-visual/banco.json";
import bancoDiscapacidadMultiple from "./ebs/discapacidad-multiple/banco.json";
import bancoTelEspecial from "./ebs/tel-especial/banco.json";
import bancoTeaEspecial from "./ebs/tea-especial/banco.json";
import bancoVestuario from "./ebs/vestuario-confeccion-textil-tp/banco.json";
import bancoLiAymara from "./ebs/lengua-indigena-aymara/banco.json";
import bancoLiMapuzungun from "./ebs/lengua-indigena-mapuzungun/banco.json";
import bancoLenguajeEpja from "./ebs/lenguaje-epja-basica/banco.json";
import bancoMatematicaEpja from "./ebs/matematica-epja-basica/banco.json";
import bancoCienciasEpja from "./ebs/ciencias-epja-basica/banco.json";
import bancoLenguajeEpjaMedia from "./ebs/lenguaje-epja-media/banco.json";
import bancoMatematicaEpjaMedia from "./ebs/matematica-epja-media/banco.json";

type Banco = { id: string; c: number }[];

const explicacionesElectronica = import.meta.glob<Record<string, string>>(
  "./ebs/electronica-tp/explicaciones/*.json",
  { eager: true, import: "default" },
);
const explicacionesAlimentos = import.meta.glob<Record<string, string>>(
  "./ebs/alimentos-tp/explicaciones/*.json",
  { eager: true, import: "default" },
);
const explicacionesMinera = import.meta.glob<Record<string, string>>(
  "./ebs/explotacion-minera-tp/explicaciones/*.json",
  { eager: true, import: "default" },
);
const explicacionesForestal = import.meta.glob<Record<string, string>>(
  "./ebs/forestal-tp/explicaciones/*.json",
  { eager: true, import: "default" },
);
const explicacionesGastronomia = import.meta.glob<Record<string, string>>(
  "./ebs/gastronomia-tp/explicaciones/*.json",
  { eager: true, import: "default" },
);
const explicacionesServiciosHoteleria = import.meta.glob<Record<string, string>>(
  "./ebs/servicios-hoteleria-tp/explicaciones/*.json",
  { eager: true, import: "default" },
);
const explicacionesGrafica = import.meta.glob<Record<string, string>>(
  "./ebs/grafica-tp/explicaciones/*.json",
  { eager: true, import: "default" },
);
const explicacionesInstalacionesSanitarias = import.meta.glob<Record<string, string>>(
  "./ebs/instalaciones-sanitarias-tp/explicaciones/*.json",
  { eager: true, import: "default" },
);
const explicacionesMecanicaAutomotiz = import.meta.glob<Record<string, string>>(
  "./ebs/mecanica-automotiz-tp/explicaciones/*.json",
  { eager: true, import: "default" },
);
const explicacionesmecanicaDeAeronavesTp = import.meta.glob<Record<string, string>>(
  "./ebs/mecanica-de-aeronaves-tp/explicaciones/*.json",
  { eager: true, import: "default" },
);
const explicacionesMecanicaIndustrial = import.meta.glob<Record<string, string>>(
  "./ebs/mecanica-industrial-tp/explicaciones/*.json",
  { eager: true, import: "default" },
);
const explicacionesAgropecuariaAgricultura = import.meta.glob<Record<string, string>>(
  "./ebs/agropecuaria-agricultura-tp/explicaciones/*.json",
  { eager: true, import: "default" },
);
const explicacionesAcuicultura = import.meta.glob<Record<string, string>>(
  "./ebs/acuicultura-tp/explicaciones/*.json",
  { eager: true, import: "default" },
);
const explicacionesAgropecuariaVitivinicola = import.meta.glob<Record<string, string>>(
  "./ebs/agropecuaria-vitivinicola-tp/explicaciones/*.json",
  { eager: true, import: "default" },
);
const explicacionesAgropecuariaPecuaria = import.meta.glob<Record<string, string>>(
  "./ebs/agropecuaria-pecuaria-tp/explicaciones/*.json",
  { eager: true, import: "default" },
);
const explicacionesAsistenciaGeologia = import.meta.glob<Record<string, string>>(
  "./ebs/asistencia-geologia-tp/explicaciones/*.json",
  { eager: true, import: "default" },
);
const explicacionesAtencionEnfermeria = import.meta.glob<Record<string, string>>(
  "./ebs/atencion-enfermeria-tp/explicaciones/*.json",
  { eager: true, import: "default" },
);
const explicacionesMetalurgiaExtractiva = import.meta.glob<Record<string, string>>(
  "./ebs/metalurgia-extractiva-tp/explicaciones/*.json",
  { eager: true, import: "default" },
);
const explicacionesRefrigeracionClimatizacion = import.meta.glob<Record<string, string>>(
  "./ebs/refrigeracion-climatizacion-tp/explicaciones/*.json",
  { eager: true, import: "default" },
);
const explicacionesElectricidad = import.meta.glob<Record<string, string>>(
  "./ebs/electricidad-tp/explicaciones/*.json",
  { eager: true, import: "default" },
);
const explicacionesContabilidad = import.meta.glob<Record<string, string>>(
  "./ebs/contabilidad-tp/explicaciones/*.json",
  { eager: true, import: "default" },
);
const explicacionesQuimicaIndustrial = import.meta.glob<Record<string, string>>(
  "./ebs/quimica-industrial-tp/explicaciones/*.json",
  { eager: true, import: "default" },
);
const explicacionesOperacionesPortuarias = import.meta.glob<Record<string, string>>(
  "./ebs/operaciones-portuarias-tp/explicaciones/*.json",
  { eager: true, import: "default" },
);
const explicacionesMontajeIndustrial = import.meta.glob<Record<string, string>>(
  "./ebs/montaje-industrial-tp/explicaciones/*.json",
  { eager: true, import: "default" },
);
const explicacionesTripulanteNavesMercantes = import.meta.glob<Record<string, string>>(
  "./ebs/tripulante-naves-mercantes-tp/explicaciones/*.json",
  { eager: true, import: "default" },
);
const explicacionesRrhh = import.meta.glob<Record<string, string>>("./rh/explicaciones/*.json", {
  eager: true,
  import: "default",
});
const explicacionesLyl = import.meta.glob<Record<string, string>>("./lyl/explicaciones/*.json", {
  eager: true,
  import: "default",
});
const explicacionesMat = import.meta.glob<Record<string, string>>("./mat/explicaciones/*.json", {
  eager: true,
  import: "default",
});
const explicacionesEb = import.meta.glob<Record<string, string>>("./eb/explicaciones/*.json", {
  eager: true,
  import: "default",
});
const explicacionesParvularia = import.meta.glob<Record<string, string>>(
  "./ebs/parvularia/explicaciones/*.json",
  { eager: true, import: "default" },
);
const explicacionesLenguaje = import.meta.glob<Record<string, string>>(
  "./ebs/lenguaje/explicaciones/*.json",
  { eager: true, import: "default" },
);
const explicacionesCienciasBasica = import.meta.glob<Record<string, string>>(
  "./ebs/ciencias/explicaciones/*.json",
  { eager: true, import: "default" },
);
const explicacionesMatematicaBasica = import.meta.glob<Record<string, string>>(
  "./ebs/matematica/explicaciones/*.json",
  { eager: true, import: "default" },
);
const explicacionesCiencias = import.meta.glob<Record<string, string>>(
  "./ebs/ciencia-ciudadania-media/explicaciones/*.json",
  { eager: true, import: "default" },
);
const explicacionesFrances = import.meta.glob<Record<string, string>>(
  "./ebs/frances-media/explicaciones/*.json",
  { eager: true, import: "default" },
);
const explicacionesFilosofia = import.meta.glob<Record<string, string>>(
  "./ebs/filosofia-media/explicaciones/*.json",
  { eager: true, import: "default" },
);
const explicacionesHistoriaBasica = import.meta.glob<Record<string, string>>(
  "./ebs/historia/explicaciones/*.json",
  { eager: true, import: "default" },
);
const explicacionesHistoria = import.meta.glob<Record<string, string>>(
  "./ebs/historia-media/explicaciones/*.json",
  { eager: true, import: "default" },
);
const explicacionesEdFisicaBasica = import.meta.glob<Record<string, string>>(
  "./ebs/edfisica/explicaciones/*.json",
  { eager: true, import: "default" },
);
const explicacionesFrancesBasica = import.meta.glob<Record<string, string>>(
  "./ebs/frances/explicaciones/*.json",
  { eager: true, import: "default" },
);
const explicacionesBiologia = import.meta.glob<Record<string, string>>(
  "./ebs/biologia-media/explicaciones/*.json",
  { eager: true, import: "default" },
);
const explicacionesArtesBasica = import.meta.glob<Record<string, string>>(
  "./ebs/artes/explicaciones/*.json",
  { eager: true, import: "default" },
);
const explicacionesArtesVisuales = import.meta.glob<Record<string, string>>(
  "./ebs/artes-visuales-media/explicaciones/*.json",
  { eager: true, import: "default" },
);
const explicacionesFisica = import.meta.glob<Record<string, string>>(
  "./ebs/fisica-media/explicaciones/*.json",
  { eager: true, import: "default" },
);
const explicacionesQuimica = import.meta.glob<Record<string, string>>(
  "./ebs/quimica-media/explicaciones/*.json",
  { eager: true, import: "default" },
);
const explicacionesCiudadana = import.meta.glob<Record<string, string>>(
  "./ebs/educacion-ciudadana-media/explicaciones/*.json",
  { eager: true, import: "default" },
);
const explicacionesTecnologia = import.meta.glob<Record<string, string>>(
  "./ebs/tecnologia-media/explicaciones/*.json",
  { eager: true, import: "default" },
);
const explicacionesEdFisica = import.meta.glob<Record<string, string>>(
  "./ebs/edfisica-media/explicaciones/*.json",
  { eager: true, import: "default" },
);
const explicacionesReligionCatolica = import.meta.glob<Record<string, string>>(
  "./ebs/religion-catolica-media/explicaciones/*.json",
  { eager: true, import: "default" },
);
const explicacionesReligionEvangelica = import.meta.glob<Record<string, string>>(
  "./ebs/religion-evangelica-media/explicaciones/*.json",
  { eager: true, import: "default" },
);
const explicacionesInglesBasica = import.meta.glob<Record<string, string>>(
  "./ebs/ingles/explicaciones/*.json",
  { eager: true, import: "default" },
);
const explicacionesIngles = import.meta.glob<Record<string, string>>(
  "./ebs/ingles-media/explicaciones/*.json",
  { eager: true, import: "default" },
);
const explicacionesMusica = import.meta.glob<Record<string, string>>(
  "./ebs/musica-media/explicaciones/*.json",
  { eager: true, import: "default" },
);
const explicacionesLogistica = import.meta.glob<Record<string, string>>("./explicaciones/*.json", {
  eager: true,
  import: "default",
});
const explicacionesAtencionParvulos = import.meta.glob<Record<string, string>>(
  "./ebs/atencion-parvulos-tp/explicaciones/*.json",
  { eager: true, import: "default" },
);
const explicacionesConectividadRedes = import.meta.glob<Record<string, string>>(
  "./ebs/conectividad-redes-tp/explicaciones/*.json",
  { eager: true, import: "default" },
);
const explicacionesConstruccionesMetalicas = import.meta.glob<Record<string, string>>(
  "./ebs/construcciones-metalicas-tp/explicaciones/*.json",
  { eager: true, import: "default" },
);
const explicacionesConstruccion = import.meta.glob<Record<string, string>>(
  "./ebs/construccion-tp/explicaciones/*.json",
  { eager: true, import: "default" },
);
const explicacionesMuebles = import.meta.glob<Record<string, string>>(
  "./ebs/muebles-terminaciones-madera-tp/explicaciones/*.json",
  { eager: true, import: "default" },
);
const explicacionesDibujoTecnico = import.meta.glob<Record<string, string>>(
  "./ebs/dibujo-tecnico-tp/explicaciones/*.json",
  { eager: true, import: "default" },
);
const explicacionesPesqueria = import.meta.glob<Record<string, string>>(
  "./ebs/pesqueria-tp/explicaciones/*.json",
  { eager: true, import: "default" },
);
const explicacionesServiciosTurismo = import.meta.glob<Record<string, string>>(
  "./ebs/servicios-turismo-tp/explicaciones/*.json",
  { eager: true, import: "default" },
);
const explicacionesProgramacion = import.meta.glob<Record<string, string>>(
  "./ebs/programacion-tp/explicaciones/*.json",
  { eager: true, import: "default" },
);
const explicacionesDeaEspecial = import.meta.glob<Record<string, string>>(
  "./ebs/dea-especial/explicaciones/*.json",
  { eager: true, import: "default" },
);
const explicacionesDiscapacidadIntelectual = import.meta.glob<Record<string, string>>(
  "./ebs/discapacidad-intelectual/explicaciones/*.json",
  { eager: true, import: "default" },
);
const explicacionesDiscapacidadAuditiva = import.meta.glob<Record<string, string>>(
  "./ebs/discapacidad-auditiva/explicaciones/*.json",
  { eager: true, import: "default" },
);
const explicacionesDiscapacidadVisual = import.meta.glob<Record<string, string>>(
  "./ebs/discapacidad-visual/explicaciones/*.json",
  { eager: true, import: "default" },
);
const explicacionesDiscapacidadMultiple = import.meta.glob<Record<string, string>>(
  "./ebs/discapacidad-multiple/explicaciones/*.json",
  { eager: true, import: "default" },
);
const explicacionesTelEspecial = import.meta.glob<Record<string, string>>(
  "./ebs/tel-especial/explicaciones/*.json",
  { eager: true, import: "default" },
);
const explicacionesTeaEspecial = import.meta.glob<Record<string, string>>(
  "./ebs/tea-especial/explicaciones/*.json",
  { eager: true, import: "default" },
);
const explicacionesVestuario = import.meta.glob<Record<string, string>>(
  "./ebs/vestuario-confeccion-textil-tp/explicaciones/*.json",
  { eager: true, import: "default" },
);

const explicacionesLenguajeEpja = import.meta.glob<Record<string, string>>(
  "./ebs/lenguaje-epja-basica/explicaciones/*.json",
  { eager: true, import: "default" },
);
const explicacionesMatematicaEpja = import.meta.glob<Record<string, string>>(
  "./ebs/matematica-epja-basica/explicaciones/*.json",
  { eager: true, import: "default" },
);
const explicacionesCienciasEpja = import.meta.glob<Record<string, string>>(
  "./ebs/ciencias-epja-basica/explicaciones/*.json",
  { eager: true, import: "default" },
);
const explicacionesLenguajeEpjaMedia = import.meta.glob<Record<string, string>>(
  "./ebs/lenguaje-epja-media/explicaciones/*.json",
  { eager: true, import: "default" },
);
const explicacionesMatematicaEpjaMedia = import.meta.glob<Record<string, string>>(
  "./ebs/matematica-epja-media/explicaciones/*.json",
  { eager: true, import: "default" },
);
const explicacionesLiAymara = import.meta.glob<Record<string, string>>(
  "./ebs/lengua-indigena-aymara/explicaciones/*.json",
  { eager: true, import: "default" },
);
const explicacionesLiMapuzungun = import.meta.glob<Record<string, string>>(
  "./ebs/lengua-indigena-mapuzungun/explicaciones/*.json",
  { eager: true, import: "default" },
);

const LETRAS = "ABCD";
const SECCIONES = [
  "1. Análisis del problema",
  "3. Análisis de las alternativas",
  "Respuesta final",
  "Regla para recordar",
];

function revisar(nombre: string, banco: Banco, archivos: Record<string, Record<string, string>>) {
  if (Object.keys(archivos).length === 0) return; // sin explicaciones todavía
  const porId = new Map(banco.map((q) => [q.id, q]));
  describe(nombre, () => {
    for (const [ruta, datos] of Object.entries(archivos)) {
      it(`${ruta}: formato pedagógico y letra correcta coherente con el banco`, () => {
        const problemas: string[] = [];
        for (const [id, html] of Object.entries(datos)) {
          const q = porId.get(id);
          if (!q) {
            problemas.push(`${id}: no existe en el banco`);
            continue;
          }
          const m = html.match(/^<p><strong>Alternativa correcta: ([A-D])\)/);
          if (!m) problemas.push(`${id}: falta «Alternativa correcta»`);
          else if (m[1] !== LETRAS[q.c])
            problemas.push(`${id}: dice ${m[1]} y el banco ${LETRAS[q.c]}`);
          for (const s of SECCIONES) if (!html.includes(s)) problemas.push(`${id}: falta «${s}»`);
        }
        expect(problemas).toEqual([]);
      });
    }
  });
}

revisar("Explicaciones Electricidad TP", bancoElectricidad as Banco, explicacionesElectricidad);
revisar(
  "Explicaciones Refrigeración y Climatización TP",
  bancoRefrigeracionClimatizacion as Banco,
  explicacionesRefrigeracionClimatizacion,
);
revisar(
  "Explicaciones Metalurgia Extractiva TP",
  bancoMetalurgiaExtractiva as Banco,
  explicacionesMetalurgiaExtractiva,
);
revisar(
  "Explicaciones Atención de Enfermería TP",
  bancoAtencionEnfermeria as Banco,
  explicacionesAtencionEnfermeria,
);
revisar(
  "Explicaciones Asistencia en Geología TP",
  bancoAsistenciaGeologia as Banco,
  explicacionesAsistenciaGeologia,
);
revisar(
  "Explicaciones Agropecuaria mención Pecuaria TP",
  bancoAgropecuariaPecuaria as Banco,
  explicacionesAgropecuariaPecuaria,
);
revisar(
  "Explicaciones Agropecuaria mención Vitivinícola TP",
  bancoAgropecuariaVitivinicola as Banco,
  explicacionesAgropecuariaVitivinicola,
);
revisar("Explicaciones Acuicultura TP", bancoAcuicultura as Banco, explicacionesAcuicultura);
revisar(
  "Explicaciones Agropecuaria mención Agricultura TP",
  bancoAgropecuariaAgricultura as Banco,
  explicacionesAgropecuariaAgricultura,
);
revisar("Explicaciones Contabilidad TP", bancoContabilidad as Banco, explicacionesContabilidad);
revisar(
  "Explicaciones Química Industrial TP",
  bancoQuimicaIndustrial as Banco,
  explicacionesQuimicaIndustrial,
);
revisar(
  "Explicaciones Muebles y Terminaciones en Madera TP",
  bancoMuebles as Banco,
  explicacionesMuebles,
);
revisar("Explicaciones Dibujo Técnico TP", bancoDibujoTecnico as Banco, explicacionesDibujoTecnico);
revisar(
  "Explicaciones Montaje Industrial TP",
  bancoMontajeIndustrial as Banco,
  explicacionesMontajeIndustrial,
);
revisar(
  "Explicaciones Operaciones Portuarias TP",
  bancoOperacionesPortuarias as Banco,
  explicacionesOperacionesPortuarias,
);
revisar("Explicaciones Programación TP", bancoProgramacion as Banco, explicacionesProgramacion);
revisar("Explicaciones DeaEspecial", bancoDeaEspecial as Banco, explicacionesDeaEspecial);
revisar(
  "Explicaciones DiscapacidadIntelectual",
  bancoDiscapacidadIntelectual as Banco,
  explicacionesDiscapacidadIntelectual,
);
revisar(
  "Explicaciones DiscapacidadAuditiva",
  bancoDiscapacidadAuditiva as Banco,
  explicacionesDiscapacidadAuditiva,
);
revisar(
  "Explicaciones DiscapacidadVisual",
  bancoDiscapacidadVisual as Banco,
  explicacionesDiscapacidadVisual,
);
revisar(
  "Explicaciones DiscapacidadMultiple",
  bancoDiscapacidadMultiple as Banco,
  explicacionesDiscapacidadMultiple,
);
revisar("Explicaciones TelEspecial", bancoTelEspecial as Banco, explicacionesTelEspecial);
revisar("Explicaciones TeaEspecial", bancoTeaEspecial as Banco, explicacionesTeaEspecial);
revisar(
  "Explicaciones Tripulante de Naves Mercantes TP",
  bancoTripulanteNavesMercantes as Banco,
  explicacionesTripulanteNavesMercantes,
);
revisar(
  "Explicaciones Mecánica Industrial TP",
  bancoMecanicaIndustrial as Banco,
  explicacionesMecanicaIndustrial,
);
revisar(
  "Explicaciones Mecánica de Aeronaves TP",
  bancomecanicaDeAeronavesTp as Banco,
  explicacionesmecanicaDeAeronavesTp,
);
revisar(
  "Explicaciones Mecánica Automotriz TP",
  bancoMecanicaAutomotiz as Banco,
  explicacionesMecanicaAutomotiz,
);
revisar(
  "Explicaciones Instalaciones Sanitarias TP",
  bancoInstalacionesSanitarias as Banco,
  explicacionesInstalacionesSanitarias,
);
revisar("Explicaciones Gráfica TP", bancoGrafica as Banco, explicacionesGrafica);
revisar("Explicaciones Gastronomía TP", bancoGastronomia as Banco, explicacionesGastronomia);
revisar(
  "Explicaciones Servicios de Hotelería TP",
  bancoServiciosHoteleria as Banco,
  explicacionesServiciosHoteleria,
);
revisar("Explicaciones Forestal TP", bancoForestal as Banco, explicacionesForestal);
revisar("Explicaciones Explotación Minera TP", bancoMinera as Banco, explicacionesMinera);
revisar(
  "Explicaciones Elaboración Industrial de Alimentos TP",
  bancoAlimentos as Banco,
  explicacionesAlimentos,
);
revisar("Explicaciones Electrónica TP", bancoElectronica as Banco, explicacionesElectronica);
revisar(
  "Explicaciones Atención de Párvulos TP",
  bancoAtencionParvulos as Banco,
  explicacionesAtencionParvulos,
);
revisar(
  "Explicaciones Conectividad y Redes TP",
  bancoConectividadRedes as Banco,
  explicacionesConectividadRedes,
);
revisar(
  "Explicaciones Construcciones Metálicas TP",
  bancoConstruccionesMetalicas as Banco,
  explicacionesConstruccionesMetalicas,
);
revisar("Explicaciones Construcción TP", bancoConstruccion as Banco, explicacionesConstruccion);
revisar("Explicaciones Pesquería TP", bancoPesqueria as Banco, explicacionesPesqueria);
revisar(
  "Explicaciones Servicios de Turismo TP",
  bancoServiciosTurismo as Banco,
  explicacionesServiciosTurismo,
);
revisar(
  "Explicaciones Vestuario y Confección Textil TP",
  bancoVestuario as Banco,
  explicacionesVestuario,
);

revisar("Explicaciones Lenguaje EPJA", bancoLenguajeEpja as Banco, explicacionesLenguajeEpja);
revisar(
  "Explicaciones Matemática EPJA",
  bancoMatematicaEpja as Banco,
  explicacionesMatematicaEpja,
);
revisar("Explicaciones Ciencias Naturales EPJA", bancoCienciasEpja as Banco, explicacionesCienciasEpja);
revisar(
  "Explicaciones Lengua y Literatura EPJA Media",
  bancoLenguajeEpjaMedia as Banco,
  explicacionesLenguajeEpjaMedia,
);
revisar(
  "Explicaciones Matemática EPJA Media",
  bancoMatematicaEpjaMedia as Banco,
  explicacionesMatematicaEpjaMedia,
);
revisar("Explicaciones Lengua Indígena Aymara", bancoLiAymara as Banco, explicacionesLiAymara);
revisar(
  "Explicaciones Lengua Indígena Mapuzungun",
  bancoLiMapuzungun as Banco,
  explicacionesLiMapuzungun,
);

revisar("Explicaciones RRHH", bancoRrhh as Banco, explicacionesRrhh);
revisar("Explicaciones Lengua y Literatura", bancoLyl as Banco, explicacionesLyl);
revisar("Explicaciones Matemática", bancoMat as Banco, explicacionesMat);
revisar("Explicaciones Generalista", bancoEb as Banco, explicacionesEb);
revisar("Explicaciones Parvularia", bancoParvularia as Banco, explicacionesParvularia);
revisar("Explicaciones Lenguaje segundo ciclo", bancoLenguaje as Banco, explicacionesLenguaje);
revisar(
  "Explicaciones Ciencias Naturales segundo ciclo",
  bancoCienciasBasica as Banco,
  explicacionesCienciasBasica,
);
revisar(
  "Explicaciones Matemática segundo ciclo",
  bancoMatematicaBasica as Banco,
  explicacionesMatematicaBasica,
);
revisar("Explicaciones Ciencias para la Ciudadanía", bancoCiencias as Banco, explicacionesCiencias);
revisar("Explicaciones Francés media", bancoFrances as Banco, explicacionesFrances);
revisar("Explicaciones Filosofía media", bancoFilosofia as Banco, explicacionesFilosofia);
revisar("Explicaciones Historia Básica", bancoHistoriaBasica as Banco, explicacionesHistoriaBasica);
revisar(
  "Explicaciones Educación Física Básica",
  bancoEdFisicaBasica as Banco,
  explicacionesEdFisicaBasica,
);
revisar("Explicaciones Francés Básica", bancoFrancesBasica as Banco, explicacionesFrancesBasica);
revisar("Explicaciones Artes Visuales Básica", bancoArtesBasica as Banco, explicacionesArtesBasica);
revisar("Explicaciones Historia media", bancoHistoria as Banco, explicacionesHistoria);
revisar("Explicaciones Biología media", bancoBiologia as Banco, explicacionesBiologia);
revisar("Explicaciones Física media", bancoFisica as Banco, explicacionesFisica);
revisar("Explicaciones Química media", bancoQuimica as Banco, explicacionesQuimica);
revisar("Explicaciones Educación Ciudadana media", bancoCiudadana as Banco, explicacionesCiudadana);
revisar("Explicaciones Tecnología media", bancoTecnologia as Banco, explicacionesTecnologia);
revisar("Explicaciones Educación Física media", bancoEdFisica as Banco, explicacionesEdFisica);
revisar("Explicaciones Inglés Básica", bancoInglesBasica as Banco, explicacionesInglesBasica);
revisar("Explicaciones Inglés media", bancoIngles as Banco, explicacionesIngles);
revisar("Explicaciones Música media", bancoMusica as Banco, explicacionesMusica);
revisar(
  "Explicaciones Religión Evangélica media",
  bancoReligionEvangelica as Banco,
  explicacionesReligionEvangelica,
);
revisar(
  "Explicaciones Religión Católica media",
  bancoReligionCatolica as Banco,
  explicacionesReligionCatolica,
);
revisar(
  "Explicaciones Artes Visuales media",
  bancoArtesVisuales as Banco,
  explicacionesArtesVisuales,
);

describe("Explicaciones Historia Básica: cobertura", () => {
  it("cada pregunta puntuable tiene su explicación", () => {
    const con = new Set(Object.values(explicacionesHistoriaBasica).flatMap((d) => Object.keys(d)));
    const sin = (bancoHistoriaBasica as (Banco[number] & { x?: number })[])
      .filter((q) => !q.x && !con.has(q.id))
      .map((q) => q.id);
    expect(sin).toEqual([]);
  });
});

describe("Explicaciones Educación Física Básica: cobertura", () => {
  it("cada pregunta puntuable tiene su explicación", () => {
    const con = new Set(Object.values(explicacionesEdFisicaBasica).flatMap((d) => Object.keys(d)));
    const sin = (bancoEdFisicaBasica as (Banco[number] & { x?: number })[])
      .filter((q) => !q.x && !con.has(q.id))
      .map((q) => q.id);
    expect(sin).toEqual([]);
  });
});

describe("Explicaciones Francés Básica: cobertura", () => {
  it("cada pregunta puntuable tiene su explicación", () => {
    const con = new Set(Object.values(explicacionesFrancesBasica).flatMap((d) => Object.keys(d)));
    const sin = (bancoFrancesBasica as (Banco[number] & { x?: number })[])
      .filter((q) => !q.x && !con.has(q.id))
      .map((q) => q.id);
    expect(sin).toEqual([]);
  });
});

describe("Explicaciones Artes Visuales Básica: cobertura", () => {
  it("cada pregunta puntuable tiene su explicación", () => {
    const con = new Set(Object.values(explicacionesArtesBasica).flatMap((d) => Object.keys(d)));
    const sin = (bancoArtesBasica as (Banco[number] & { x?: number })[])
      .filter((q) => !q.x && !con.has(q.id))
      .map((q) => q.id);
    expect(sin).toEqual([]);
  });
});

describe("Explicaciones Inglés Básica: cobertura", () => {
  it("cada pregunta puntuable tiene su explicación", () => {
    const con = new Set(Object.values(explicacionesInglesBasica).flatMap((d) => Object.keys(d)));
    const sin = (bancoInglesBasica as (Banco[number] & { x?: number })[])
      .filter((q) => !q.x && !con.has(q.id))
      .map((q) => q.id);
    expect(sin).toEqual([]);
  });
});

describe("Explicaciones Lengua y Literatura: cobertura", () => {
  it("cada pregunta del banco tiene su explicación", () => {
    const con = new Set(Object.values(explicacionesLyl).flatMap((d) => Object.keys(d)));
    const sin = (bancoLyl as Banco).filter((q) => !con.has(q.id)).map((q) => q.id);
    expect(sin).toEqual([]);
  });
});

// Logística conserva su formato original: solo se exige que cada id exista en el banco.
describe("Explicaciones Logística", () => {
  const ids = new Set((bancoLogistica as Banco).map((q) => q.id));
  for (const [ruta, datos] of Object.entries(explicacionesLogistica)) {
    it(`${ruta}: todos los ids existen en el banco`, () => {
      expect(Object.keys(datos).filter((id) => !ids.has(id))).toEqual([]);
    });
  }
});

describe("Explicaciones Generalista: cobertura", () => {
  it("cada pregunta del banco tiene su explicación", () => {
    const con = new Set(Object.values(explicacionesEb).flatMap((d) => Object.keys(d)));
    const sin = (bancoEb as Banco).filter((q) => !con.has(q.id)).map((q) => q.id);
    expect(sin).toEqual([]);
  });
});

describe("Explicaciones Parvularia: cobertura", () => {
  it("cada pregunta del banco tiene su explicación", () => {
    const con = new Set(Object.values(explicacionesParvularia).flatMap((d) => Object.keys(d)));
    const sin = (bancoParvularia as Banco).filter((q) => !con.has(q.id)).map((q) => q.id);
    expect(sin).toEqual([]);
  });
});

describe("Explicaciones Lenguaje segundo ciclo: cobertura", () => {
  it("cada pregunta del banco tiene su explicación", () => {
    const con = new Set(Object.values(explicacionesLenguaje).flatMap((d) => Object.keys(d)));
    const sin = (bancoLenguaje as Banco).filter((q) => !con.has(q.id)).map((q) => q.id);
    expect(sin).toEqual([]);
  });
});

describe("Explicaciones Ciencias Naturales segundo ciclo: cobertura", () => {
  it("cada pregunta del banco tiene su explicación", () => {
    const con = new Set(Object.values(explicacionesCienciasBasica).flatMap((d) => Object.keys(d)));
    const sin = (bancoCienciasBasica as Banco).filter((q) => !con.has(q.id)).map((q) => q.id);
    expect(sin).toEqual([]);
  });
});

describe("Explicaciones Matemática segundo ciclo: cobertura", () => {
  it("cada pregunta del banco tiene su explicación", () => {
    const con = new Set(
      Object.values(explicacionesMatematicaBasica).flatMap((d) => Object.keys(d)),
    );
    // ebm-2018-08: la imagen del enunciado está dañada y falta el original; sin explicación hasta recuperarlo.
    const pendientes = new Set(["ebm-2018-08"]);
    const sin = (bancoMatematicaBasica as Banco)
      .filter((q) => !con.has(q.id) && !pendientes.has(q.id))
      .map((q) => q.id);
    expect(sin).toEqual([]);
  });
});

describe("Explicaciones Ciencias para la Ciudadanía: cobertura", () => {
  it("cada pregunta del banco tiene su explicación", () => {
    const con = new Set(Object.values(explicacionesCiencias).flatMap((d) => Object.keys(d)));
    const sin = (bancoCiencias as Banco).filter((q) => !con.has(q.id)).map((q) => q.id);
    expect(sin).toEqual([]);
  });
});

describe("Explicaciones Francés media: cobertura", () => {
  it("cada pregunta del banco tiene su explicación", () => {
    const con = new Set(Object.values(explicacionesFrances).flatMap((d) => Object.keys(d)));
    const sin = (bancoFrances as Banco).filter((q) => !con.has(q.id)).map((q) => q.id);
    expect(sin).toEqual([]);
  });
});

describe("Explicaciones Filosofía media: cobertura", () => {
  it("cada pregunta del banco tiene su explicación", () => {
    const con = new Set(Object.values(explicacionesFilosofia).flatMap((d) => Object.keys(d)));
    const sin = (bancoFilosofia as Banco).filter((q) => !con.has(q.id)).map((q) => q.id);
    expect(sin).toEqual([]);
  });
});

describe("Explicaciones Historia media: cobertura", () => {
  it("cada pregunta del banco tiene su explicación", () => {
    const con = new Set(Object.values(explicacionesHistoria).flatMap((d) => Object.keys(d)));
    const sin = (bancoHistoria as Banco).filter((q) => !con.has(q.id)).map((q) => q.id);
    expect(sin).toEqual([]);
  });
});

describe("Explicaciones Biología media: cobertura", () => {
  it("cada pregunta del banco tiene su explicación", () => {
    const con = new Set(Object.values(explicacionesBiologia).flatMap((d) => Object.keys(d)));
    const sin = (bancoBiologia as Banco).filter((q) => !con.has(q.id)).map((q) => q.id);
    expect(sin).toEqual([]);
  });
});

describe("Explicaciones Artes Visuales media: cobertura", () => {
  it("cada pregunta del banco tiene su explicación", () => {
    const con = new Set(Object.values(explicacionesArtesVisuales).flatMap((d) => Object.keys(d)));
    const sin = (bancoArtesVisuales as Banco).filter((q) => !con.has(q.id)).map((q) => q.id);
    expect(sin).toEqual([]);
  });
});

describe("Explicaciones Física media: cobertura", () => {
  it("cada pregunta del banco tiene su explicación", () => {
    const con = new Set(Object.values(explicacionesFisica).flatMap((d) => Object.keys(d)));
    const sin = (bancoFisica as Banco).filter((q) => !con.has(q.id)).map((q) => q.id);
    expect(sin).toEqual([]);
  });
});

describe("Explicaciones Química media: cobertura", () => {
  it("cada pregunta del banco tiene su explicación", () => {
    const con = new Set(Object.values(explicacionesQuimica).flatMap((d) => Object.keys(d)));
    const sin = (bancoQuimica as Banco).filter((q) => !con.has(q.id)).map((q) => q.id);
    expect(sin).toEqual([]);
  });
});

describe("Explicaciones Educación Ciudadana media: cobertura", () => {
  it("cada pregunta del banco tiene su explicación", () => {
    const con = new Set(Object.values(explicacionesCiudadana).flatMap((d) => Object.keys(d)));
    const sin = (bancoCiudadana as Banco).filter((q) => !con.has(q.id)).map((q) => q.id);
    expect(sin).toEqual([]);
  });
});

describe("Explicaciones Tecnología media: cobertura", () => {
  it("cada pregunta del banco tiene su explicación", () => {
    const con = new Set(Object.values(explicacionesTecnologia).flatMap((d) => Object.keys(d)));
    const sin = (bancoTecnologia as Banco).filter((q) => !con.has(q.id)).map((q) => q.id);
    expect(sin).toEqual([]);
  });
});

describe("Explicaciones Educación Física media: cobertura", () => {
  it("cada pregunta del banco tiene su explicación", () => {
    const con = new Set(Object.values(explicacionesEdFisica).flatMap((d) => Object.keys(d)));
    const sin = (bancoEdFisica as Banco).filter((q) => !con.has(q.id)).map((q) => q.id);
    expect(sin).toEqual([]);
  });
});

describe("Explicaciones Religión Católica media: cobertura", () => {
  it("cada pregunta del banco tiene su explicación", () => {
    const con = new Set(
      Object.values(explicacionesReligionCatolica).flatMap((d) => Object.keys(d)),
    );
    const sin = (bancoReligionCatolica as Banco).filter((q) => !con.has(q.id)).map((q) => q.id);
    expect(sin).toEqual([]);
  });
});

describe("Explicaciones Religión Evangélica media: cobertura", () => {
  it("cada pregunta del banco tiene su explicación", () => {
    const con = new Set(
      Object.values(explicacionesReligionEvangelica).flatMap((d) => Object.keys(d)),
    );
    const sin = (bancoReligionEvangelica as Banco).filter((q) => !con.has(q.id)).map((q) => q.id);
    expect(sin).toEqual([]);
  });
});

describe("Explicaciones Inglés media: cobertura", () => {
  it("cada pregunta del banco tiene su explicación", () => {
    const con = new Set(Object.values(explicacionesIngles).flatMap((d) => Object.keys(d)));
    const sin = (bancoIngles as Banco).filter((q) => !con.has(q.id)).map((q) => q.id);
    expect(sin).toEqual([]);
  });
});

describe("Explicaciones Música media: cobertura", () => {
  it("cada pregunta del banco tiene su explicación", () => {
    const con = new Set(Object.values(explicacionesMusica).flatMap((d) => Object.keys(d)));
    const sin = (bancoMusica as Banco).filter((q) => !con.has(q.id)).map((q) => q.id);
    expect(sin).toEqual([]);
  });
});

describe("Cobertura Matemática", () => {
  const ids = new Set(Object.values(explicacionesMat).flatMap((datos) => Object.keys(datos)));
  const preguntas = bancoMat as {
    id: string;
    m: string;
    s?: string;
    o?: string[];
    ie?: string[];
    pre?: string;
  }[];

  it("toda pregunta tiene su explicación pedagógica", () => {
    expect(preguntas.filter((q) => !ids.has(q.id)).map((q) => q.id)).toEqual([]);
  });

  it("enunciado y alternativas en texto salvo las de imagen completa", () => {
    const mal = preguntas.filter((q) =>
      q.m === "i" ? false : !q.s || !q.o || q.o.length !== 4 || q.o.some((o) => !o.trim()),
    );
    expect(mal.map((q) => q.id)).toEqual([]);
  });

  it("las fórmulas \\( \\) están balanceadas", () => {
    const campos = (q: (typeof preguntas)[number]) => [q.s ?? "", q.pre ?? "", ...(q.o ?? [])];
    const mal = preguntas.filter((q) =>
      campos(q).some((t) => t.split("\\(").length !== t.split("\\)").length),
    );
    expect(mal.map((q) => q.id)).toEqual([]);
  });
});

describe("Cobertura Contabilidad TP", () => {
  const ids = new Set(Object.values(explicacionesContabilidad).flatMap((m) => Object.keys(m)));
  const preguntas = bancoContabilidad as { id: string; m: string; s?: string; o?: string[] }[];

  it("toda pregunta tiene su explicación pedagógica", () => {
    expect(preguntas.filter((q) => !ids.has(q.id)).map((q) => q.id)).toEqual([]);
  });

  it("enunciado y alternativas en texto salvo las de imagen completa", () => {
    const mal = preguntas.filter((q) =>
      q.m === "i" ? false : !q.s || !q.o || q.o.length !== 4 || q.o.some((o) => !o.trim()),
    );
    expect(mal.map((q) => q.id)).toEqual([]);
  });
});

describe("Cobertura Química Industrial TP", () => {
  const ids = new Set(Object.values(explicacionesQuimicaIndustrial).flatMap((m) => Object.keys(m)));
  const preguntas = bancoQuimicaIndustrial as { id: string; m: string; s?: string; o?: string[] }[];

  it("toda pregunta tiene su explicación pedagógica", () => {
    expect(preguntas.filter((q) => !ids.has(q.id)).map((q) => q.id)).toEqual([]);
  });

  it("enunciado y alternativas en texto salvo las de imagen completa", () => {
    const mal = preguntas.filter((q) =>
      q.m === "i" ? false : !q.s || !q.o || q.o.length !== 4 || q.o.some((o) => !o.trim()),
    );
    expect(mal.map((q) => q.id)).toEqual([]);
  });
});

describe("Cobertura Dibujo Técnico TP", () => {
  const ids = new Set(Object.values(explicacionesDibujoTecnico).flatMap((m) => Object.keys(m)));
  const preguntas = bancoDibujoTecnico as { id: string; m: string; s?: string; o?: string[] }[];

  it("toda pregunta tiene su explicación pedagógica", () => {
    expect(preguntas.filter((q) => !ids.has(q.id)).map((q) => q.id)).toEqual([]);
  });

  it("enunciado y alternativas en texto salvo las de imagen completa", () => {
    const mal = preguntas.filter((q) =>
      q.m === "i" ? false : !q.s || !q.o || q.o.length !== 4 || q.o.some((o) => !o.trim()),
    );
    expect(mal.map((q) => q.id)).toEqual([]);
  });
});

describe("Cobertura Programación TP", () => {
  const ids = new Set(Object.values(explicacionesProgramacion).flatMap((m) => Object.keys(m)));
  const preguntas = bancoProgramacion as { id: string; m: string; s?: string; o?: string[] }[];

  it("toda pregunta tiene su explicación pedagógica", () => {
    expect(preguntas.filter((q) => !ids.has(q.id)).map((q) => q.id)).toEqual([]);
  });

  it("enunciado y alternativas en texto salvo las de imagen completa", () => {
    const mal = preguntas.filter((q) =>
      q.m === "i" ? false : !q.s || !q.o || q.o.length !== 4 || q.o.some((o) => !o.trim()),
    );
    expect(mal.map((q) => q.id)).toEqual([]);
  });
});

describe("Cobertura Servicios de Turismo TP", () => {
  const ids = new Set(Object.values(explicacionesServiciosTurismo).flatMap((m) => Object.keys(m)));
  const preguntas = bancoServiciosTurismo as { id: string; m: string; s?: string; o?: string[] }[];

  it("toda pregunta tiene su explicación pedagógica", () => {
    expect(preguntas.filter((q) => !ids.has(q.id)).map((q) => q.id)).toEqual([]);
  });

  it("enunciado y alternativas en texto salvo las de imagen completa", () => {
    const mal = preguntas.filter((q) =>
      q.m === "i" ? false : !q.s || !q.o || q.o.length !== 4 || q.o.some((o) => !o.trim()),
    );
    expect(mal.map((q) => q.id)).toEqual([]);
  });
});

describe("Cobertura Muebles y Terminaciones en Madera TP", () => {
  const ids = new Set(Object.values(explicacionesMuebles).flatMap((m) => Object.keys(m)));
  const preguntas = bancoMuebles as {
    id: string;
    y: number;
    m: string;
    s?: string;
    o?: string[];
  }[];
  // Las pruebas 2020, 2021 y 2024 se cargaron después: sus explicaciones se redactan aparte y
  // por ahora solo repiten las de preguntas idénticas de 2017-2019. Cuando estén completas,
  // agregar esos años a esta lista.
  const aniosCompletos = [2017, 2018, 2019];

  it("toda pregunta tiene su explicación pedagógica", () => {
    expect(
      preguntas.filter((q) => aniosCompletos.includes(q.y) && !ids.has(q.id)).map((q) => q.id),
    ).toEqual([]);
  });

  it("enunciado y alternativas en texto salvo las de imagen completa", () => {
    const mal = preguntas.filter((q) =>
      q.m === "i" ? false : !q.s || !q.o || q.o.length !== 4 || q.o.some((o) => !o.trim()),
    );
    expect(mal.map((q) => q.id)).toEqual([]);
  });
});

describe("Cobertura Atención de Párvulos TP", () => {
  const ids = new Set(Object.values(explicacionesAtencionParvulos).flatMap((m) => Object.keys(m)));
  const preguntas = bancoAtencionParvulos as { id: string; m: string; s?: string; o?: string[] }[];

  it("toda pregunta tiene su explicación pedagógica", () => {
    expect(preguntas.filter((q) => !ids.has(q.id)).map((q) => q.id)).toEqual([]);
  });

  it("enunciado y alternativas en texto salvo las de imagen completa", () => {
    const mal = preguntas.filter((q) =>
      q.m === "i" ? false : !q.s || !q.o || q.o.length !== 4 || q.o.some((o) => !o.trim()),
    );
    expect(mal.map((q) => q.id)).toEqual([]);
  });
});

describe("Cobertura Conectividad y Redes TP", () => {
  const ids = new Set(Object.values(explicacionesConectividadRedes).flatMap((m) => Object.keys(m)));
  const preguntas = bancoConectividadRedes as { id: string; m: string; s?: string; o?: string[] }[];

  it("toda pregunta tiene su explicación pedagógica", () => {
    expect(preguntas.filter((q) => !ids.has(q.id)).map((q) => q.id)).toEqual([]);
  });

  it("enunciado y alternativas en texto salvo las de imagen completa", () => {
    const mal = preguntas.filter((q) =>
      q.m === "i" ? false : !q.s || !q.o || q.o.length !== 4 || q.o.some((o) => !o.trim()),
    );
    expect(mal.map((q) => q.id)).toEqual([]);
  });
});

describe("Cobertura Construcciones Metálicas TP", () => {
  const ids = new Set(
    Object.values(explicacionesConstruccionesMetalicas).flatMap((m) => Object.keys(m)),
  );
  const preguntas = bancoConstruccionesMetalicas as {
    id: string;
    m: string;
    s?: string;
    o?: string[];
  }[];

  it("toda pregunta tiene su explicación pedagógica", () => {
    expect(preguntas.filter((q) => !ids.has(q.id)).map((q) => q.id)).toEqual([]);
  });

  it("enunciado y alternativas en texto salvo las de imagen completa", () => {
    const mal = preguntas.filter((q) =>
      q.m === "i" ? false : !q.s || !q.o || q.o.length !== 4 || q.o.some((o) => !o.trim()),
    );
    expect(mal.map((q) => q.id)).toEqual([]);
  });
});

describe("Cobertura Construcción TP", () => {
  const ids = new Set(Object.values(explicacionesConstruccion).flatMap((m) => Object.keys(m)));
  const preguntas = bancoConstruccion as { id: string; m: string; s?: string; o?: string[] }[];

  it("toda pregunta tiene su explicación pedagógica", () => {
    expect(preguntas.filter((q) => !ids.has(q.id)).map((q) => q.id)).toEqual([]);
  });

  it("enunciado y alternativas en texto salvo las de imagen completa", () => {
    const mal = preguntas.filter((q) =>
      q.m === "i" ? false : !q.s || !q.o || q.o.length !== 4 || q.o.some((o) => !o.trim()),
    );
    expect(mal.map((q) => q.id)).toEqual([]);
  });
});

describe("Cobertura Operaciones Portuarias TP", () => {
  const ids = new Set(
    Object.values(explicacionesOperacionesPortuarias).flatMap((m) => Object.keys(m)),
  );
  const preguntas = bancoOperacionesPortuarias as {
    id: string;
    m: string;
    s?: string;
    o?: string[];
  }[];

  it("toda pregunta tiene su explicación pedagógica", () => {
    expect(preguntas.filter((q) => !ids.has(q.id)).map((q) => q.id)).toEqual([]);
  });

  it("enunciado y alternativas en texto salvo las de imagen completa", () => {
    const mal = preguntas.filter((q) =>
      q.m === "i" ? false : !q.s || !q.o || q.o.length !== 4 || q.o.some((o) => !o.trim()),
    );
    expect(mal.map((q) => q.id)).toEqual([]);
  });
});

describe("Cobertura Pesquería TP", () => {
  const ids = new Set(Object.values(explicacionesPesqueria).flatMap((m) => Object.keys(m)));
  const preguntas = bancoPesqueria as { id: string; m: string; s?: string; o?: string[] }[];

  it("toda pregunta tiene su explicación pedagógica", () => {
    expect(preguntas.filter((q) => !ids.has(q.id)).map((q) => q.id)).toEqual([]);
  });

  it("enunciado y alternativas en texto salvo las de imagen completa", () => {
    const mal = preguntas.filter((q) =>
      q.m === "i" ? false : !q.s || !q.o || q.o.length !== 4 || q.o.some((o) => !o.trim()),
    );
    expect(mal.map((q) => q.id)).toEqual([]);
  });
});

describe("Cobertura Vestuario y Confección Textil TP", () => {
  const preguntas = bancoVestuario as { id: string; m: string; s?: string; o?: string[] }[];

  it("enunciado y alternativas en texto salvo las de imagen completa", () => {
    const mal = preguntas.filter((q) =>
      q.m === "i" ? false : !q.s || !q.o || q.o.length !== 4 || q.o.some((o) => !o.trim()),
    );
    expect(mal.map((q) => q.id)).toEqual([]);
  });
});

describe("Cobertura Lenguaje EPJA", () => {
  const ids = new Set(Object.values(explicacionesLenguajeEpja).flatMap((m) => Object.keys(m)));
  it("toda pregunta tiene su explicación pedagógica", () => {
    expect((bancoLenguajeEpja as { id: string }[]).filter((q) => !ids.has(q.id)).map((q) => q.id)).toEqual(
      [],
    );
  });
});

describe("Cobertura Matemática EPJA", () => {
  const ids = new Set(Object.values(explicacionesMatematicaEpja).flatMap((m) => Object.keys(m)));
  it("toda pregunta tiene su explicación pedagógica", () => {
    expect((bancoMatematicaEpja as { id: string }[]).filter((q) => !ids.has(q.id)).map((q) => q.id)).toEqual(
      [],
    );
  });
});

describe("Cobertura Ciencias Naturales EPJA", () => {
  const ids = new Set(Object.values(explicacionesCienciasEpja).flatMap((m) => Object.keys(m)));
  it("toda pregunta tiene su explicación pedagógica", () => {
    expect((bancoCienciasEpja as { id: string }[]).filter((q) => !ids.has(q.id)).map((q) => q.id)).toEqual(
      [],
    );
  });
});

describe("Cobertura Lengua y Literatura EPJA Media", () => {
  const ids = new Set(Object.values(explicacionesLenguajeEpjaMedia).flatMap((m) => Object.keys(m)));
  it("toda pregunta tiene su explicación pedagógica", () => {
    expect((bancoLenguajeEpjaMedia as { id: string }[]).filter((q) => !ids.has(q.id)).map((q) => q.id)).toEqual(
      [],
    );
  });
});

describe("Cobertura Matemática EPJA Media", () => {
  const ids = new Set(Object.values(explicacionesMatematicaEpjaMedia).flatMap((m) => Object.keys(m)));
  it("toda pregunta tiene su explicación pedagógica", () => {
    expect(
      (bancoMatematicaEpjaMedia as { id: string }[]).filter((q) => !ids.has(q.id)).map((q) => q.id),
    ).toEqual([]);
  });
});

describe("Cobertura Lengua Indígena Aymara", () => {
  const ids = new Set(Object.values(explicacionesLiAymara).flatMap((m) => Object.keys(m)));
  it("toda pregunta tiene su explicación pedagógica", () => {
    expect((bancoLiAymara as { id: string }[]).filter((q) => !ids.has(q.id)).map((q) => q.id)).toEqual(
      [],
    );
  });
});

describe("Cobertura Lengua Indígena Mapuzungun", () => {
  const ids = new Set(Object.values(explicacionesLiMapuzungun).flatMap((m) => Object.keys(m)));
  it("toda pregunta tiene su explicación pedagógica", () => {
    expect((bancoLiMapuzungun as { id: string }[]).filter((q) => !ids.has(q.id)).map((q) => q.id)).toEqual(
      [],
    );
  });
});

describe("Cobertura Tripulante de Naves Mercantes TP", () => {
  const ids = new Set(
    Object.values(explicacionesTripulanteNavesMercantes).flatMap((m) => Object.keys(m)),
  );
  const preguntas = bancoTripulanteNavesMercantes as {
    id: string;
    m: string;
    s?: string;
    o?: string[];
  }[];

  it("toda pregunta tiene su explicación pedagógica", () => {
    expect(preguntas.filter((q) => !ids.has(q.id)).map((q) => q.id)).toEqual([]);
  });

  it("enunciado y alternativas en texto salvo las de imagen completa", () => {
    const mal = preguntas.filter((q) =>
      q.m === "i" ? false : !q.s || !q.o || q.o.length !== 4 || q.o.some((o) => !o.trim()),
    );
    expect(mal.map((q) => q.id)).toEqual([]);
  });
});

describe("Cobertura Electricidad TP", () => {
  const ids = new Set(Object.values(explicacionesElectricidad).flatMap((m) => Object.keys(m)));
  const preguntas = bancoElectricidad as { id: string; m: string; s?: string; o?: string[] }[];

  it("toda pregunta tiene su explicación pedagógica", () => {
    expect(preguntas.filter((q) => !ids.has(q.id)).map((q) => q.id)).toEqual([]);
  });

  it("enunciado y alternativas en texto salvo las de imagen completa", () => {
    const mal = preguntas.filter((q) =>
      q.m === "i" ? false : !q.s || !q.o || q.o.length !== 4 || q.o.some((o) => !o.trim()),
    );
    expect(mal.map((q) => q.id)).toEqual([]);
  });
});

describe("Cobertura Electrónica TP", () => {
  const ids = new Set(Object.values(explicacionesElectronica).flatMap((m) => Object.keys(m)));
  const preguntas = bancoElectronica as { id: string; m: string; s?: string; o?: string[] }[];

  it("toda pregunta tiene su explicación pedagógica", () => {
    expect(preguntas.filter((q) => !ids.has(q.id)).map((q) => q.id)).toEqual([]);
  });

  it("enunciado y alternativas en texto salvo las de imagen completa", () => {
    const mal = preguntas.filter((q) =>
      q.m === "i" ? false : !q.s || !q.o || q.o.length !== 4 || q.o.some((o) => !o.trim()),
    );
    expect(mal.map((q) => q.id)).toEqual([]);
  });
});

describe("Cobertura Elaboración Industrial de Alimentos TP", () => {
  const ids = new Set(Object.values(explicacionesAlimentos).flatMap((m) => Object.keys(m)));
  const preguntas = bancoAlimentos as { id: string; m: string; s?: string; o?: string[] }[];

  it("toda pregunta tiene su explicación pedagógica", () => {
    expect(preguntas.filter((q) => !ids.has(q.id)).map((q) => q.id)).toEqual([]);
  });

  it("enunciado y alternativas en texto salvo las de imagen completa", () => {
    const mal = preguntas.filter((q) =>
      q.m === "i" ? false : !q.s || !q.o || q.o.length !== 4 || q.o.some((o) => !o.trim()),
    );
    expect(mal.map((q) => q.id)).toEqual([]);
  });
});

describe("Cobertura Explotación Minera TP", () => {
  const ids = new Set(Object.values(explicacionesMinera).flatMap((m) => Object.keys(m)));
  const preguntas = bancoMinera as { id: string; m: string; s?: string; o?: string[] }[];

  it("toda pregunta tiene su explicación pedagógica", () => {
    expect(preguntas.filter((q) => !ids.has(q.id)).map((q) => q.id)).toEqual([]);
  });

  it("enunciado y alternativas en texto salvo las de imagen completa", () => {
    const mal = preguntas.filter((q) =>
      q.m === "i" ? false : !q.s || !q.o || q.o.length !== 4 || q.o.some((o) => !o.trim()),
    );
    expect(mal.map((q) => q.id)).toEqual([]);
  });
});

describe("Cobertura Forestal TP", () => {
  const ids = new Set(Object.values(explicacionesForestal).flatMap((m) => Object.keys(m)));
  const preguntas = bancoForestal as { id: string; m: string; s?: string; o?: string[] }[];

  it("toda pregunta tiene su explicación pedagógica", () => {
    expect(preguntas.filter((q) => !ids.has(q.id)).map((q) => q.id)).toEqual([]);
  });

  it("enunciado y alternativas en texto salvo las de imagen completa", () => {
    const mal = preguntas.filter((q) =>
      q.m === "i" ? false : !q.s || !q.o || q.o.length !== 4 || q.o.some((o) => !o.trim()),
    );
    expect(mal.map((q) => q.id)).toEqual([]);
  });
});

describe("Cobertura Gastronomía TP", () => {
  const ids = new Set(Object.values(explicacionesGastronomia).flatMap((m) => Object.keys(m)));
  const preguntas = bancoGastronomia as { id: string; m: string; s?: string; o?: string[] }[];

  it("toda pregunta tiene su explicación pedagógica", () => {
    expect(preguntas.filter((q) => !ids.has(q.id)).map((q) => q.id)).toEqual([]);
  });

  it("enunciado y alternativas en texto salvo las de imagen completa", () => {
    const mal = preguntas.filter((q) =>
      q.m === "i" ? false : !q.s || !q.o || q.o.length !== 4 || q.o.some((o) => !o.trim()),
    );
    expect(mal.map((q) => q.id)).toEqual([]);
  });
});

describe("Cobertura Servicios de Hotelería TP", () => {
  const ids = new Set(
    Object.values(explicacionesServiciosHoteleria).flatMap((m) => Object.keys(m)),
  );
  const preguntas = bancoServiciosHoteleria as {
    id: string;
    m: string;
    s?: string;
    o?: string[];
  }[];

  it("toda pregunta tiene su explicación pedagógica", () => {
    expect(preguntas.filter((q) => !ids.has(q.id)).map((q) => q.id)).toEqual([]);
  });

  it("enunciado y alternativas en texto salvo las de imagen completa", () => {
    const mal = preguntas.filter((q) =>
      q.m === "i" ? false : !q.s || !q.o || q.o.length !== 4 || q.o.some((o) => !o.trim()),
    );
    expect(mal.map((q) => q.id)).toEqual([]);
  });
});

describe("Cobertura Gráfica TP", () => {
  const ids = new Set(Object.values(explicacionesGrafica).flatMap((m) => Object.keys(m)));
  const preguntas = bancoGrafica as { id: string; m: string; s?: string; o?: string[] }[];

  it("toda pregunta tiene su explicación pedagógica", () => {
    expect(preguntas.filter((q) => !ids.has(q.id)).map((q) => q.id)).toEqual([]);
  });

  it("enunciado y alternativas en texto salvo las de imagen completa", () => {
    const mal = preguntas.filter((q) =>
      q.m === "i" ? false : !q.s || !q.o || q.o.length !== 4 || q.o.some((o) => !o.trim()),
    );
    expect(mal.map((q) => q.id)).toEqual([]);
  });
});

describe("Cobertura Instalaciones Sanitarias TP", () => {
  const ids = new Set(
    Object.values(explicacionesInstalacionesSanitarias).flatMap((m) => Object.keys(m)),
  );
  const preguntas = bancoInstalacionesSanitarias as {
    id: string;
    m: string;
    s?: string;
    o?: string[];
  }[];

  it("toda pregunta tiene su explicación pedagógica", () => {
    expect(preguntas.filter((q) => !ids.has(q.id)).map((q) => q.id)).toEqual([]);
  });

  it("enunciado y alternativas en texto salvo las de imagen completa", () => {
    const mal = preguntas.filter((q) =>
      q.m === "i" ? false : !q.s || !q.o || q.o.length !== 4 || q.o.some((o) => !o.trim()),
    );
    expect(mal.map((q) => q.id)).toEqual([]);
  });
});

describe("Cobertura Mecánica Automotriz TP", () => {
  const ids = new Set(Object.values(explicacionesMecanicaAutomotiz).flatMap((m) => Object.keys(m)));
  const preguntas = bancoMecanicaAutomotiz as { id: string; m: string; s?: string; o?: string[] }[];

  it("toda pregunta tiene su explicación pedagógica", () => {
    expect(preguntas.filter((q) => !ids.has(q.id)).map((q) => q.id)).toEqual([]);
  });

  it("enunciado y alternativas en texto salvo las de imagen completa", () => {
    const mal = preguntas.filter((q) =>
      q.m === "i" ? false : !q.s || !q.o || q.o.length !== 4 || q.o.some((o) => !o.trim()),
    );
    expect(mal.map((q) => q.id)).toEqual([]);
  });
});

describe("Cobertura Mecánica de Aeronaves TP", () => {
  const ids = new Set(
    Object.values(explicacionesmecanicaDeAeronavesTp).flatMap((m) => Object.keys(m)),
  );
  const preguntas = bancomecanicaDeAeronavesTp as {
    id: string;
    m: string;
    s?: string;
    o?: string[];
  }[];

  it("toda pregunta tiene su explicación pedagógica", () => {
    expect(preguntas.filter((q) => !ids.has(q.id)).map((q) => q.id)).toEqual([]);
  });

  it("enunciado y alternativas en texto salvo las de imagen completa", () => {
    const mal = preguntas.filter((q) =>
      q.m === "i" ? false : !q.s || !q.o || q.o.length !== 4 || q.o.some((o) => !o.trim()),
    );
    expect(mal.map((q) => q.id)).toEqual([]);
  });
});

describe("Cobertura Mecánica Industrial TP", () => {
  const ids = new Set(
    Object.values(explicacionesMecanicaIndustrial).flatMap((m) => Object.keys(m)),
  );
  const preguntas = bancoMecanicaIndustrial as {
    id: string;
    m: string;
    s?: string;
    o?: string[];
  }[];

  it("toda pregunta tiene su explicación pedagógica", () => {
    expect(preguntas.filter((q) => !ids.has(q.id)).map((q) => q.id)).toEqual([]);
  });

  it("enunciado y alternativas en texto salvo las de imagen completa", () => {
    const mal = preguntas.filter((q) =>
      q.m === "i" ? false : !q.s || !q.o || q.o.length !== 4 || q.o.some((o) => !o.trim()),
    );
    expect(mal.map((q) => q.id)).toEqual([]);
  });
});

describe("Cobertura Agropecuaria mención Agricultura TP", () => {
  const preguntas = bancoAgropecuariaAgricultura as {
    id: string;
    m: string;
    s?: string;
    o?: string[];
  }[];

  // Las explicaciones de todos los años ya están cargadas.
  it("enunciado y alternativas en texto salvo las de imagen completa", () => {
    const mal = preguntas.filter((q) =>
      q.m === "i" ? false : !q.s || !q.o || q.o.length !== 4 || q.o.some((o) => !o.trim()),
    );
    expect(mal.map((q) => q.id)).toEqual([]);
  });
});

describe("Cobertura Acuicultura TP", () => {
  const preguntas = bancoAcuicultura as { id: string; m: string; s?: string; o?: string[] }[];

  // Todavía no tiene explicaciones redactadas (ver registro.ts); pendiente de una próxima carga.
  it("enunciado y alternativas en texto salvo las de imagen completa", () => {
    const mal = preguntas.filter((q) =>
      q.m === "i" ? false : !q.s || !q.o || q.o.length !== 4 || q.o.some((o) => !o.trim()),
    );
    expect(mal.map((q) => q.id)).toEqual([]);
  });
});

describe("Cobertura Agropecuaria mención Vitivinícola TP", () => {
  const preguntas = bancoAgropecuariaVitivinicola as {
    id: string;
    m: string;
    s?: string;
    o?: string[];
  }[];

  // Todavía no tiene explicaciones redactadas (ver registro.ts); pendiente de una próxima carga.
  it("enunciado y alternativas en texto salvo las de imagen completa", () => {
    const mal = preguntas.filter((q) =>
      q.m === "i" ? false : !q.s || !q.o || q.o.length !== 4 || q.o.some((o) => !o.trim()),
    );
    expect(mal.map((q) => q.id)).toEqual([]);
  });
});

describe("Cobertura Agropecuaria mención Pecuaria TP", () => {
  const preguntas = bancoAgropecuariaPecuaria as {
    id: string;
    m: string;
    s?: string;
    o?: string[];
  }[];

  // Todavía no tiene explicaciones redactadas (ver registro.ts); pendiente de una próxima carga.
  it("enunciado y alternativas en texto salvo las de imagen completa", () => {
    const mal = preguntas.filter((q) =>
      q.m === "i" ? false : !q.s || !q.o || q.o.length !== 4 || q.o.some((o) => !o.trim()),
    );
    expect(mal.map((q) => q.id)).toEqual([]);
  });
});

describe("Cobertura Asistencia en Geología TP", () => {
  const preguntas = bancoAsistenciaGeologia as {
    id: string;
    m: string;
    s?: string;
    o?: string[];
  }[];

  it("enunciado y alternativas en texto salvo las de imagen completa", () => {
    const mal = preguntas.filter((q) =>
      q.m === "i" ? false : !q.s || !q.o || q.o.length !== 4 || q.o.some((o) => !o.trim()),
    );
    expect(mal.map((q) => q.id)).toEqual([]);
  });
});

describe("Cobertura Atención de Enfermería TP", () => {
  const preguntas = bancoAtencionEnfermeria as {
    id: string;
    m: string;
    s?: string;
    o?: string[];
  }[];

  it("enunciado y alternativas en texto salvo las de imagen completa", () => {
    const mal = preguntas.filter((q) =>
      q.m === "i" ? false : !q.s || !q.o || q.o.length !== 4 || q.o.some((o) => !o.trim()),
    );
    expect(mal.map((q) => q.id)).toEqual([]);
  });
});

describe("Cobertura Metalurgia Extractiva TP", () => {
  const preguntas = bancoMetalurgiaExtractiva as {
    id: string;
    m: string;
    s?: string;
    o?: string[];
  }[];

  it("enunciado y alternativas en texto salvo las de imagen completa", () => {
    const mal = preguntas.filter((q) =>
      q.m === "i" ? false : !q.s || !q.o || q.o.length !== 4 || q.o.some((o) => !o.trim()),
    );
    expect(mal.map((q) => q.id)).toEqual([]);
  });
});

describe("Cobertura Refrigeración y Climatización TP", () => {
  const ids = new Set(
    Object.values(explicacionesRefrigeracionClimatizacion).flatMap((m) => Object.keys(m)),
  );
  const preguntas = bancoRefrigeracionClimatizacion as {
    id: string;
    m: string;
    s?: string;
    o?: string[];
  }[];

  it("toda pregunta tiene su explicación pedagógica", () => {
    expect(preguntas.filter((q) => !ids.has(q.id)).map((q) => q.id)).toEqual([]);
  });

  it("enunciado y alternativas en texto salvo las de imagen completa", () => {
    const mal = preguntas.filter((q) =>
      q.m === "i" ? false : !q.s || !q.o || q.o.length !== 4 || q.o.some((o) => !o.trim()),
    );
    expect(mal.map((q) => q.id)).toEqual([]);
  });
});
