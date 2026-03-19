export const getWhatsAppLink = (phone: string, message?: string) => {
    return `https://wa.me/${phone}?text=${encodeURIComponent(
        message || "Hola, quiero consultar por un turno"
    )}`;
};