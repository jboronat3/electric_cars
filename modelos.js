// Modelos predefinidos para rellenar el formulario de un clic.
// Precios y consumos orientativos de España (octubre 2026). Las ayudas son estimaciones:
// compruébalas en el concesionario, cambian con cada plan y campaña.
// Los consumos son algo superiores a los WLTP oficiales para reflejar un uso real.
//
// `valores.precio` es el precio de nuevo. En los modelos pensados para segunda mano,
// precio de nuevo y depreciación están ajustados para que el precio estimado de usado
// se parezca a los anuncios. `usado` es el año y los km típicos al elegirlo de segunda mano.

window.MODELOS = {
  electrico: [
    {
      id: "byd-dolphin",
      nombre: "BYD Dolphin 60 kWh",
      valores: {
        precio: 36690, ayudas: 4500,
        consumoKwh100: 16.5,
        mantenimiento: 300, seguro: 600, impuesto: 25, depreciacion: 15,
      },
      usado: { anioMatriculacion: 2023, kmActuales: 45000 },
    },
    {
      // Usados de 2023 por 16.000–18.000 €.
      id: "mg4-51",
      nombre: "MG4 51 kWh",
      valores: {
        precio: 30000, ayudas: 0,
        consumoKwh100: 17,
        mantenimiento: 300, seguro: 500, impuesto: 25, depreciacion: 20,
      },
      usado: { anioMatriculacion: 2023, kmActuales: 45000 },
    },
    {
      // Usados de 2020 por 16.000–20.000 €; 64 kWh, más autonomía y maletero familiar.
      id: "kia-e-niro-64",
      nombre: "Kia e-Niro 64 kWh",
      valores: {
        precio: 38000, ayudas: 0,
        consumoKwh100: 16.5,
        mantenimiento: 300, seguro: 550, impuesto: 25, depreciacion: 17,
      },
      usado: { anioMatriculacion: 2020, kmActuales: 80000 },
    },
    {
      // Usados de 2021–2023 por 14.000–17.500 €. Batería pequeña: unos 170 km reales,
      // suficiente para el día a día pero justo para viajes largos.
      id: "mazda-mx30",
      nombre: "Mazda MX-30 35,5 kWh",
      valores: {
        precio: 34000, ayudas: 0,
        consumoKwh100: 18.5,
        mantenimiento: 300, seguro: 500, impuesto: 25, depreciacion: 20,
      },
      usado: { anioMatriculacion: 2021, kmActuales: 50000 },
    },
    {
      // SUV de 4,61 m, maletero de 461 L, batería LFP de 60,2 kWh (430 km WLTP).
      // Tarifa 37.490 €, PVP con descuentos de marca 32.490 €; km0 y seminuevos de 2026 por 31.000–35.000 €.
      // Ayudas a cero: depende del plan vigente y del concesionario.
      id: "geely-e5",
      nombre: "Geely E5 Pro 60 kWh",
      valores: {
        precio: 32490, ayudas: 0,
        consumoKwh100: 17,
        mantenimiento: 300, seguro: 550, impuesto: 25, depreciacion: 20,
      },
      usado: { anioMatriculacion: 2026, kmActuales: 8000 },
    },
    {
      // Berlina de 4,78 m, 340 CV, batería de 83,9 kWh (hasta 613 km WLTP). Tarifa 65.550 €.
      // Usados de 2023 por 37.000–40.000 €; de 2024–2025 por 48.000–53.000 €.
      // Sin ayudas: pasa del precio máximo de los planes. Seguro y mantenimiento de marca premium.
      id: "bmw-i4-edrive40",
      nombre: "BMW i4 eDrive40",
      valores: {
        precio: 65550, ayudas: 0,
        consumoKwh100: 17.5,
        mantenimiento: 400, seguro: 800, impuesto: 25, depreciacion: 18,
      },
      usado: { anioMatriculacion: 2023, kmActuales: 45000 },
    },
    {
      // SUV de 4,30 m, batería de 81,4 kWh (605 km WLTP, unos 450 km reales; 14,9 kWh/100 km homologados).
      // PVP 38.540 € (tarifa sin ofertas 43.315 €); usados de 2025 por 33.000–34.000 €.
      id: "kia-ev3-lr-earth",
      nombre: "Kia EV3 Long Range Earth",
      valores: {
        precio: 38540, ayudas: 0,
        consumoKwh100: 16.5,
        mantenimiento: 300, seguro: 550, impuesto: 25, depreciacion: 15,
      },
      usado: { anioMatriculacion: 2025, kmActuales: 15000 },
    },
  ],
  hibrido: [
    {
      id: "byd-atto2-dmi",
      nombre: "BYD Atto 2 DM-i Boost",
      valores: {
        precio: 27740, ayudas: 3000,
        consumoKwh100: 18, consumoL100: 5.2, porcentajeElectrico: 65,
        mantenimiento: 450, seguro: 600, impuesto: 25, depreciacion: 15,
      },
      usado: { anioMatriculacion: 2025, kmActuales: 20000 },
    },
    {
      // Usados de 2021 por ~15.000 €; unos 45 km reales en eléctrico.
      id: "kia-niro-phev",
      nombre: "Kia Niro PHEV 1.6 GDi",
      valores: {
        precio: 33000, ayudas: 0,
        consumoKwh100: 17, consumoL100: 5.3, porcentajeElectrico: 65,
        mantenimiento: 450, seguro: 500, impuesto: 30, depreciacion: 17,
      },
      usado: { anioMatriculacion: 2021, kmActuales: 80000 },
    },
    {
      // Usados de 2024 por 22.000–25.000 €; unos 85 km eléctricos (WLTP). El motor
      // rotativo solo genera electricidad y gasta bastante cuando entra.
      id: "mazda-mx30-rev",
      nombre: "Mazda MX-30 R-EV",
      valores: {
        precio: 36000, ayudas: 0,
        consumoKwh100: 18, consumoL100: 6.5, porcentajeElectrico: 75,
        mantenimiento: 400, seguro: 550, impuesto: 25, depreciacion: 20,
      },
      usado: { anioMatriculacion: 2024, kmActuales: 25000 },
    },
  ],
  gasolina: [
    {
      id: "skoda-octavia",
      nombre: "Skoda Octavia 1.5 TSI 150 CV",
      valores: {
        precio: 32600, ayudas: 0,
        consumoL100: 6.0,
        mantenimiento: 600, seguro: 550, impuesto: 100, depreciacion: 13,
      },
      usado: { anioMatriculacion: 2021, kmActuales: 70000 },
    },
    {
      // Familiar; etiqueta C (gasolina desde 2006). Usados de 2020 por ~15.000–16.000 €.
      // Impuesto: circulación + impuesto catalán de CO₂ (~115–130 g/km, pocos euros).
      id: "skoda-octavia-combi",
      nombre: "Skoda Octavia Combi 1.5 TSI 150 CV",
      valores: {
        precio: 29000, ayudas: 0,
        consumoL100: 6.5,
        mantenimiento: 600, seguro: 500, impuesto: 110, depreciacion: 13,
      },
      usado: { anioMatriculacion: 2020, kmActuales: 90000 },
    },
  ],
};
