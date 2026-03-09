const siteConfig = {
  businessName: 'Tú Clínica',
  fullName: 'Tú Clínica — Odontología y Ortodoncia',
  tagline: '¡Tu Sonrisa es Nuestra Prioridad!',
  subtitle: 'Centro Nacional de Ortodoncia',
  doctor: 'Dr. Juan José Batista Barría',
  phones: [
    { number: '6654-2383', whatsapp: 'https://wa.me/50766542383' },
    { number: '6391-1093', whatsapp: 'https://wa.me/50763911093' },
    { number: '6140-6661', whatsapp: 'https://wa.me/50761406661' },
  ],
  primaryWhatsApp: 'https://wa.me/50766542383',
  whatsappMessage: '?text=Hola%2C%20me%20gustar%C3%ADa%20agendar%20una%20cita',
  instagram: 'https://www.instagram.com/tuclinicadentallosandes',
  instagramHandle: '@tuclinicadentallosandes',
  location: {
    mall: 'Los Andes Mall',
    local: 'Local 153',
    directions: 'Subiendo las escaleras frente a Sport Line, luego hacia Smart Fit',
    city: 'Panamá',
    mapUrl: 'https://maps.google.com/?q=Centro+Comercial+Los+Andes+Panama',
  },
  hours: {
    weekdays: '10:00 AM — 6:00 PM',
    saturday: '10:00 AM — 6:00 PM',
    sunday: '10:00 AM — 6:00 PM',
    label: 'Lunes a Domingo',
  },
  services: [
    {
      id: 'ortodoncia',
      title: 'Ortodoncia',
      description: 'Brackets metálicos, estéticos y tratamientos de alineación dental para todas las edades.',
      price: 'Desde B/.29/mes',
      icon: 'teeth',
    },
    {
      id: 'limpieza',
      title: 'Limpieza Dental',
      description: 'Limpieza profesional para mantener tus dientes sanos y una sonrisa brillante.',
      price: 'B/.25',
      icon: 'sparkle',
    },
    {
      id: 'calzas',
      title: 'Calzas (Restauraciones)',
      description: 'Restauraciones dentales con materiales de alta calidad para proteger tus dientes.',
      price: 'Desde B/.20',
      icon: 'tooth',
    },
    {
      id: 'endodoncia',
      title: 'Endodoncia',
      description: 'Tratamiento de conductos para salvar dientes dañados y eliminar el dolor.',
      icon: 'root',
    },
    {
      id: 'diagnostico',
      title: 'Diagnóstico Digital',
      description: 'Radiografías panorámicas y diagnóstico completo con tecnología moderna.',
      price: 'Panorámica + Consulta B/.25',
      icon: 'xray',
    },
    {
      id: 'preventiva',
      title: 'Odontología Preventiva',
      description: 'Prevención y cuidado dental para mantener tu salud bucal óptima.',
      icon: 'shield',
    },
  ],
  promo: {
    title: '¡Regreso a Clases con Sonrisas Saludables!',
    subtitle: 'Pack Regreso a Clases',
    validUntil: '31 de marzo 2026',
    items: [
      { name: '3 Calzas', price: 'B/.100.00' },
      { name: '2 Limpiezas Dentales', price: 'B/.40.00' },
      { name: 'Panorámica + Consulta', price: 'B/.25.00' },
    ],
    note: 'Aplica sólo con previas citas reservadas',
  },
  reviews: [
    {
      name: 'María G.',
      text: 'Excelente atención, muy profesionales y amables. Mi hijo quedó encantado con el trato del doctor. ¡Totalmente recomendados!',
      rating: 5,
    },
    {
      name: 'Carlos R.',
      text: 'Los precios son súper accesibles y el trabajo es de primera. Me hicieron una limpieza impecable. Volveré sin duda.',
      rating: 5,
    },
    {
      name: 'Ana P.',
      text: 'Llevé a mis dos hijos para brackets y el proceso fue muy cómodo. La clínica es moderna y está muy bien ubicada en el mall.',
      rating: 5,
    },
    {
      name: 'Roberto M.',
      text: 'Me realizaron una endodoncia sin dolor. El Dr. Batista es muy profesional y explica todo el procedimiento con paciencia.',
      rating: 5,
    },
  ],
  faqs: [
    {
      question: '¿Necesito cita previa?',
      answer: 'Sí, recomendamos agendar tu cita por WhatsApp para garantizar tu espacio y recibir atención personalizada.',
    },
    {
      question: '¿A partir de qué edad pueden usar brackets?',
      answer: 'Generalmente se recomienda a partir de los 7 años para una evaluación inicial. El tratamiento con brackets usualmente inicia entre los 11 y 14 años, pero cada caso es único.',
    },
    {
      question: '¿Cuánto dura un tratamiento de ortodoncia?',
      answer: 'Dependiendo del caso, un tratamiento de ortodoncia puede durar entre 12 y 24 meses. Durante tu consulta inicial, te daremos un estimado personalizado.',
    },
    {
      question: '¿Aceptan pagos con tarjeta?',
      answer: 'Sí, aceptamos efectivo, tarjetas de débito y crédito. También ofrecemos planes de pago accesibles para tratamientos de ortodoncia.',
    },
    {
      question: '¿La consulta inicial tiene costo?',
      answer: 'La panorámica + consulta tiene un costo de B/.25.00. Aprovecha nuestra promoción de Regreso a Clases por tiempo limitado.',
    },
    {
      question: '¿Dónde están ubicados exactamente?',
      answer: 'Estamos en Los Andes Mall, Local 153. Sube las escaleras frente a Sport Line y camina hacia Smart Fit. ¡Nos encontrarás fácilmente!',
    },
  ],
}

export default siteConfig
