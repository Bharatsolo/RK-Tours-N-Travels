import { ContactInfo } from "@/types";

export const contactInfo: ContactInfo = {
    phone: "+91 8331051132",
    whatsapp: "918331051132",
    email: "rktoursntravels94@gmail.com",
    address: "Varalla rathnam bazaar, backside of government school, Piduguralla palnadu DT -AP 522413",
    mapUrl: "https://maps.google.com/?q=RK+Tours+Noida"
};

export const getWhatsAppLink = (message: string) => {
    const encoded = encodeURIComponent(message);
    return `https://wa.me/${contactInfo.whatsapp}?text=${encoded}`;
};
