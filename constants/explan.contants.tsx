const FOOTER_CENTERS = [
  {
    city: "Barranquilla",
    address: "Carrera 53 #82-86 Ocean Towers Building",
  },
  {
    city: "Bogotá",
    address: "Carrera 7BIS # 124 - 26 AMC Building, 7mo piso",
  },
  {
    city: "Cali",
    address: "Unicentro Centro Comercial Oasis Oficina 405",
  },
] as const;

const FOOTER_SOCIALS = [
  {
    label: "Instagram",
    href: "https://www.instagram.com/alangonzalezmd/",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="size-5" aria-hidden>
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    label: "RealSelf",
    href: "https://www.realself.com/dr/alan-gonzalez-bogota-colombia",
    icon: (
      <svg viewBox="0 0 1080 1080" fill="currentColor" className="size-5" aria-hidden>
        <path d="M791.01,641.23c0,42.77-19.49,79.58-56.84,106.65-35.73,25.45-82.29,39.52-132.64,39.52-68.21-.54-134.26-22.73-189.48-62.25l59.55-88.25c32.49,28.7,82.29,46.56,131.01,46.56,36.82,0,63.34-17.86,63.34-42.77,0-30.85-39.52-44.39-84.99-60.09-65.5-22.74-146.71-50.34-146.71-140.21,0-42.77,20.57-82.83,55.76-107.19,36.81-26.53,80.66-40.6,126.14-40.06,63.34,0,128.84,23.82,159.16,46.56l-57.93,89.32c-17.86-12.45-51.43-31.94-91.49-31.94s-67.13,16.24-67.13,40.6,33.57,36.27,76.34,50.35c69.29,22.74,155.91,51.43,155.91,153.2Z"></path>
        <rect x="50.43" y="302.88" width="124.51" height="474.78"></rect>
        <path d="M377.95,377.05c0,46.56-37.9,84.45-84.45,84.45s-84.46-37.89-84.46-84.45,37.9-84.45,84.46-84.45,84.45,37.89,84.45,84.45Z"></path>
        <path d="M1029.57,702.95c0,46.56-37.89,84.45-84.45,84.45s-84.45-37.89-84.45-84.45,37.9-84.45,84.45-84.45,84.45,37.89,84.45,84.45Z"></path>
      </svg>
    ),
  },
  // {
  //   label: "YouTube",
  //   href: "https://youtube.com",
  //   icon: (
  //     <svg viewBox="0 0 24 24" fill="currentColor" className="size-5" aria-hidden>
  //       <path d="M21.8 8.4a2.5 2.5 0 00-1.76-1.77C18.36 6.25 12 6.25 12 6.25s-6.36 0-8.04.38A2.5 2.5 0 002.2 8.4 26.3 26.3 0 002 12a26.3 26.3 0 00.2 3.6 2.5 2.5 0 001.76 1.77C5.64 17.75 12 17.75 12 17.75s6.36 0 8.04-.38a2.5 2.5 0 001.76-1.77A26.3 26.3 0 0022 12a26.3 26.3 0 00-.2-3.6zM10 15.25V8.75L15.5 12 10 15.25z" />
  //     </svg>
  //   ),
  // },
  {
    label: "WhatsApp",
    href: "https://api.whatsapp.com/send?phone=573188889992&text=Quiero%20agendar%20una%20cita",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="size-5" aria-hidden>
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.435 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
      </svg>
    ),
  },
] as  const;

const TESTIMONIALS = [
  {
      id: 1,
    name: "María Alejandra.",
    city: "Nueva York, USA",
    technique: "BRALIFT®",
    video: "https://vz-45d71fd3-28a.b-cdn.net/d163f3e5-0635-45cf-a74f-fbdffd809bc5/playlist.m3u8",
    thumbnail:'https://vz-45d71fd3-28a.b-cdn.net/d163f3e5-0635-45cf-a74f-fbdffd809bc5/thumbnail.jpg',
    // Preview:'https://vz-45d71fd3-28a.b-cdn.net/a5a50c42-8a5d-442a-a4e9-4cd2fadfa09e/preview.webp?v=1781707547'

  },
  {
    id:2,
    name: "Mayra Castejon.",
    city: "Mexico",
    technique: "Reconstrucción + Elevación",
    video: "https://vz-45d71fd3-28a.b-cdn.net/a5a50c42-8a5d-442a-a4e9-4cd2fadfa09e/playlist.m3u8",
    thumbnail:"https://vz-45d71fd3-28a.b-cdn.net/a5a50c42-8a5d-442a-a4e9-4cd2fadfa09e/thumbnail.jpg",
    // preview:"https://vz-45d71fd3-28a.b-cdn.net/a5a50c42-8a5d-442a-a4e9-4cd2fadfa09e/preview.webp?v=1781708079"
  },
  {
    id:3,
    name: "Olga Lucia Restrepo.",
    city: "Miami, USA",
    technique: "Reducción mamaria",
    video: "https://vz-45d71fd3-28a.b-cdn.net/f03baec8-5b11-4bb0-8623-c716b3625d90/playlist.m3u8",
    thumbnail:"https://vz-45d71fd3-28a.b-cdn.net/f03baec8-5b11-4bb0-8623-c716b3625d90/thumbnail.jpg",

  },
  {
    id:4,
    name: "Zoe Padilla.",
    city: "León, Mexico",
    technique: "Explantación mamaria",
    video: "https://vz-45d71fd3-28a.b-cdn.net/1aa69ce2-5185-47e0-bcdc-252be7a37707/playlist.m3u8",
    thumbnail:"https://vz-45d71fd3-28a.b-cdn.net/1aa69ce2-5185-47e0-bcdc-252be7a37707/thumbnail.jpg",

  },
  {
     id: 5,
    name: "Athena Kassimis.",
    city: "Nueva York, USA",
    technique: "Explantación mamaria",
    video: "https://vz-45d71fd3-28a.b-cdn.net/fb8a7b1e-0383-4371-a126-ef064eb24da8/playlist.m3u8",
    thumbnail:"https://vz-45d71fd3-28a.b-cdn.net/fb8a7b1e-0383-4371-a126-ef064eb24da8/thumbnail.jpg",

  },

   {
    id: 6,
    name: "Aurea Urteaga.",
    city: "USA",
    technique: "Explantación mamaria",
    video: "https://vz-45d71fd3-28a.b-cdn.net/d60f5c01-2eec-463d-a550-ecd9fea78e9c/playlist.m3u8",
    thumbnail:"https://vz-45d71fd3-28a.b-cdn.net/d60f5c01-2eec-463d-a550-ecd9fea78e9c/thumbnail.jpg",

  },
     {
    id: 7,
    name: "Geanny Peguero.",
    city: "USA",
    technique: "Explantación mamaria",
    video: "https://vz-45d71fd3-28a.b-cdn.net/1294cc4e-e632-4562-84bf-e8db7c8950bb/playlist.m3u8",
    thumbnail:"https://vz-45d71fd3-28a.b-cdn.net/1294cc4e-e632-4562-84bf-e8db7c8950bb/thumbnail.jpg",

  },
      {
    id: 8,
    name: "Carolina Montealegre.",
    city: "Alemania",
    technique: "Explantación mamaria",
    video: "https://vz-45d71fd3-28a.b-cdn.net/df2349cd-7f4f-48dc-9901-9be46f92d4b3/playlist.m3u8",
    thumbnail:"https://vz-45d71fd3-28a.b-cdn.net/df2349cd-7f4f-48dc-9901-9be46f92d4b3/thumbnail.jpg",
  },
  {
    id: 9,
    name: "Jennifer Palazon.",
    city: "España, Alicante",
    technique: "Explantación mamaria",
    video: "https://vz-45d71fd3-28a.b-cdn.net/1a5954ae-0cdf-46b9-8356-859a57963627/playlist.m3u8",
    thumbnail:"https://vz-45d71fd3-28a.b-cdn.net/1a5954ae-0cdf-46b9-8356-859a57963627/thumbnail.jpg",
  },
  {
    id: 10,
    name: "Gloria Vega.",
    city: "New Haven, USA",
    technique: "Explantación mamaria",
    video: "https://vz-45d71fd3-28a.b-cdn.net/0ac97a85-5f28-455b-aa39-a45df94d2edd/playlist.m3u8",
    thumbnail:"https://vz-45d71fd3-28a.b-cdn.net/0ac97a85-5f28-455b-aa39-a45df94d2edd/thumbnail.jpg",
  },
  {
    id: 11,
    name: "Miriam Mejía.",
    city: "Honduras",
    technique: "Explantación mamaria",
    video: "https://vz-45d71fd3-28a.b-cdn.net/7aadc2b8-c10d-440d-9d96-46625bc6e1c9/playlist.m3u8",
    thumbnail:"https://vz-45d71fd3-28a.b-cdn.net/7aadc2b8-c10d-440d-9d96-46625bc6e1c9/thumbnail.jpg",
  },
  {
    id: 12,
    name: "Yvonne Arciniegas Padron.",
    city: "Maracai, Venezuela",
    technique: "Explantación mamaria",
    video: "https://vz-45d71fd3-28a.b-cdn.net/1f1f5787-adbf-4494-afc7-a4974e4829a2/playlist.m3u8",
    thumbnail:"https://vz-45d71fd3-28a.b-cdn.net/1f1f5787-adbf-4494-afc7-a4974e4829a2/thumbnail_50b1813a.jpg",
  },

   {
    id: 13,
    name: "Margarita Fischlin.",
    city: "Italia",
    technique: "Explantación mamaria",
    video: "https://vz-45d71fd3-28a.b-cdn.net/cbe9f75b-2977-42ec-927c-250e6b43bb88/playlist.m3u8",
    thumbnail:"https://vz-45d71fd3-28a.b-cdn.net/cbe9f75b-2977-42ec-927c-250e6b43bb88/thumbnail.jpg",
  
  },
   {
    id: 14,
    name: "Margarita Barbosa.",
    city: "USA",
    technique: "Explantación mamaria",
    video: "https://vz-45d71fd3-28a.b-cdn.net/a7a821fb-fe01-4a7a-905d-f9c38decd6d2/playlist.m3u8",
    thumbnail:"https://vz-45d71fd3-28a.b-cdn.net/a7a821fb-fe01-4a7a-905d-f9c38decd6d2/thumbnail.jpg",
  },








] as const;

export { FOOTER_CENTERS, FOOTER_SOCIALS, TESTIMONIALS };
