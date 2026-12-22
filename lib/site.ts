export const site = {
  name: "Suzellen",
  profession: "Nutricionista",
  title: "Suzellen | Nutricionista em Recife e online",
  // WhatsApp confirmado seguindo o link da bio do Instagram
  // (@suzellennutri): bit.ly/suzellennutricionista -> wa.link ->
  // api.whatsapp.com/send?phone=5581988867566.
  // TODO: confirmar nome completo, CRN e endereço com a profissional
  // antes de divulgar (não constam no perfil).
  phone: "5581988867566",
  displayPhone: "+55 81 98886-7566",
  contactUrl: "https://api.whatsapp.com/send?phone=5581988867566",
  instagram: "https://www.instagram.com/suzellennutri/",
  instagramHandle: "@suzellennutri",
  description:
    "Suzellen, nutricionista em Recife e online. Antropometrista, com estratégia e individualidade: nutrição sem extremismo, respeitando sua história, sua rotina e suas escolhas.",
};

const messages = {
  presencial:
    "Olá, Suzellen! Gostaria de receber informações sobre os atendimentos em Recife.",
  online:
    "Olá, Suzellen! Gostaria de receber informações sobre os atendimentos online.",
  geral:
    "Olá, Suzellen! Gostaria de receber informações sobre os atendimentos.",
};

export function bookingLink(kind: "presencial" | "online" | "geral" = "geral") {
  return `${site.contactUrl}&text=${encodeURIComponent(messages[kind])}`;
}
