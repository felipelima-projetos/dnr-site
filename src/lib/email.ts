import "server-only";

export const emailConfigurado = () => Boolean(process.env.RESEND_API_KEY && process.env.CONTATO_DE && process.env.CONTATO_PARA);
