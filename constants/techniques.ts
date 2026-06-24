export type TechniqueCase = {
  id: string;
  before: string;
  after: string;
  label: string;
};

export type Technique = {
  id: string;
  numero: string;
  nombre: string;
  subtitulo: string;
  shortDescription: string;
  descripcion: string;
  fromLeft: boolean;
  imagenes: readonly TechniqueCase[];
  video: string;
  enlaceWhatsapp: string;
  poster:string
};

export const TECHNIQUES = [
  {
    id: "bralan",

    numero: "01",
    nombre: "BRALAN®",
    subtitulo: "Reconstrucción + Elevación",
    enlaceWhatsapp:
      "https://api.whatsapp.com/send?phone=573188889992&text=Hola%2C%20quisiera%20obtener%20m%C3%A1s%20informaci%C3%B3n%20sobre%20la%20t%C3%A9cnica%20BRALAN.",
    shortDescription:
      "Técnica exclusiva que combina la remoción de implantes con reconstrucción mamaria anatómica. Incisión en forma de L que minimiza cicatrices visibles.",
    descripcion:
      "A veces, los pacientes sufren una respuesta autoinmune a sus implantes mamarios o experimentan una sensación de cuerpo extraño. Otras veces, un paciente puede sentir que sus senos aumentados ya no se ajustan a los cambios en su cuerpo, o el material del implante mamario tiene más de 10 años. En estos casos, se puede recomendar la remoción de implantes mamarios. El Dr. Alan realizará una incisión en forma de L para remover los implantes, minimizando la cantidad de cicatrices visibles.",
    fromLeft: true,
    imagenes: [
      {
        id: "bralan_1",
        before: "/BRALAN/bralan_1_a.png",
        after: "/BRALAN/bralan_1_d.png",
        label: "Caso 01",
      },
      {
        id: "bralan_2",
        before: "/BRALAN/bralan_2_a.png",
        after: "/BRALAN/bralan_2_d.png",
        label: "Caso 02",
      },
      {
        id: "bralan_3",
        before: "/BRALAN/bralan_3_a.png",
        after: "/BRALAN/bralan_3_d.png",
        label: "Caso 03",
      },
      {
        id: "bralan_4",
        before: "/BRALAN/bralan_4_a.png",
        after: "/BRALAN/bralan_4_d.png",
        label: "Caso 04",
      },
       {
        id: "bralan_5",
        before: "/BRALAN/bralan_5_a.png",
        after: "/BRALAN/bralan_5_d.png",
        label: "Caso 05",
      },
    ],
    video:
      "https://vz-6892fa66-dcd.b-cdn.net/a615e417-db43-48b7-88d5-89ad63e57430/playlist.m3u8",
       poster:"https://vz-6892fa66-dcd.b-cdn.net/a615e417-db43-48b7-88d5-89ad63e57430/thumbnail.jpg"
  },
  {
    id: "brar",
    numero: "02",
    enlaceWhatsapp:
      "https://api.whatsapp.com/send?phone=573188889992&text=Hola%2C%20quisiera%20obtener%20m%C3%A1s%20informaci%C3%B3n%20sobre%20la%20t%C3%A9cnica%20BRAR.",
    nombre: "BRAR®",
    subtitulo: "Reducción Mamaria",
    shortDescription:
      "Reducción funcional y estética que alivia molestias físicas como dolor de espalda y hombros.",
    descripcion: `La reducción mamaria en Colombia implica la eliminación de tejido, grasa y exceso de piel de los senos para crear una apariencia más equilibrada. A menudo se combina con una elevación mamaria para garantizar que los senos mantengan una posición juvenil en el pecho a medida que cambian de tamaño y forma. Este procedimiento se adapta a las necesidades precisas de cada paciente para garantizar un resultado natural y bello.`,
    fromLeft: false,
    imagenes: [
      {
        id: "brar_1",
        before: "/BRAR/brar_1_a.png",
        after: "/BRAR/brar_1_d.png",
        label: "Caso 01",
      },
      {
        id: "brar_2",
        before: "/BRAR/brar_2_a.png",
        after: "/BRAR/brar_2_d.png",
        label: "Caso 02",
      },
      {
        id: "brar_3",
        before: "/BRAR/brar_3_a.png",
        after: "/BRAR/brar_3_d.png",
        label: "Caso 03",
      },
    ],
    video: "https://vz-6892fa66-dcd.b-cdn.net/57800160-d02c-4c5c-aaef-ac5b4fa850fc/playlist.m3u8",
     poster:"https://vz-6892fa66-dcd.b-cdn.net/57800160-d02c-4c5c-aaef-ac5b4fa850fc/thumbnail.jpg"
  },
  {
    id: "bralift",
    numero: "03",
    nombre: "BRALIFT®",
    enlaceWhatsapp:
      "https://api.whatsapp.com/send?phone=573188889992&text=Hola%2C%20quisiera%20obtener%20m%C3%A1s%20informaci%C3%B3n%20sobre%20la%20t%C3%A9cnica%20BRALFIT.",
    subtitulo: "Elevación Mamaria",
    shortDescription:
      "Elevación mamaria con resultados firmes, simétricos y duraderos. Elimina la piel laxa y reposiciona los senos.",
    descripcion:
      "Una elevación de senos en Colombia elimina la piel laxa y reposiciona los senos a un punto más alto en el pecho. Si es necesario, los pezones también pueden ser reposicionados para que estén proporcionados con la nueva posición de los senos. A menudo se combina con reconstrucción mamaria, reducción o remoción de implantes para lograr un resultado superior.",
    fromLeft: true,
    imagenes: [
      {
        id: "bralift_1",
        before: "/BRALIFT/bralift_1_a.png",
        after: "/BRALIFT/bralift_1_d.png",
        label: "Caso 01",
      },
      {
        id: "bralift_2",
        before: "/BRALIFT/bralift_2_a.png",
        after: "/BRALIFT/bralift_2_d.png",
        label: "Caso 02",
      },
      {
        id: "bralift_3",
        before: "/BRALIFT/bralift_3_a.png",
        after: "/BRALIFT/bralift_3_d.png",
        label: "Caso 03",
      },
    ],
    video:
      "https://vz-6892fa66-dcd.b-cdn.net/5e75ce4a-81a4-4b97-a4a6-d4f4b4cff4b0/playlist.m3u8",
    poster:"https://vz-6892fa66-dcd.b-cdn.net/5e75ce4a-81a4-4b97-a4a6-d4f4b4cff4b0/thumbnail.jpg"
  },
  {
    id: "bral",
    numero: "04",
    enlaceWhatsapp:
      "https://api.whatsapp.com/send?phone=573188889992&text=Hola%2C%20quisiera%20obtener%20m%C3%A1s%20informaci%C3%B3n%20sobre%20la%20t%C3%A9cnica%20BRAL.",
    nombre: "BRAL®",
    subtitulo: "Volumen Natural",
    shortDescription:
      "Lipoinyección de grasa autóloga en los senos para un volumen natural completamente personalizado.",
    descripcion:
      "La cirugía de aumento mamario en Colombia es un procedimiento seguro que se realiza bajo los más altos estándares de calidad, cuidado y servicio. Podemos cambiar la forma y el tamaño de tus senos sin implantes, utilizando tu propio tejido para obtener resultados duraderos que se ven naturales, son mejores para tu salud y se ajustan a tus deseos. Pacientes de todo el mundo vienen a realizar su cirugía de aumento mamario en Colombia con el Dr. Alan González",
    fromLeft: false,
    imagenes: [
      {
        id: "bral_1",
        before: "/BRAL/bral_1_a.png",
        after: "/BRAL/bral_1_d.png",
        label: "Caso 01",
      },
      {
        id: "bral_2",
        before: "/BRAL/bral_2_a.png",
        after: "/BRAL/bral_2_d.png",
        label: "Caso 02",
      },
      {
        id: "bral_3",
        before: "/BRAL/bral_3_a.png",
        after: "/BRAL/bral_3_d.png",
        label: "Caso 03",
      },
    ],
    video: "https://vz-6892fa66-dcd.b-cdn.net/7e9fef7c-314d-4ccc-a5f4-7a79fb2c7c06/playlist.m3u8",
     poster:"https://vz-6892fa66-dcd.b-cdn.net/7e9fef7c-314d-4ccc-a5f4-7a79fb2c7c06/thumbnail.jpg"
  },
] as const satisfies readonly Technique[];

export const TECHNIQUE_SUMMARY = TECHNIQUES.map(
  ({ id, nombre, subtitulo, shortDescription, numero }) => ({
    id,
    name: nombre,
    tagline: subtitulo,
    description: shortDescription,
    number: numero,
  }),
);

export const MARQUEE_ITEMS = [
  ...TECHNIQUES.map((t) => t.nombre),
  "25+ Años",
  "Cirugía Natural",
  "Sin Implantes",
  "Colombia",
] as const;
