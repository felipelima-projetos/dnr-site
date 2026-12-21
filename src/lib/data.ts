const LONGA = new Intl.DateTimeFormat("pt-BR", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
export const dataLonga = (iso: string) => LONGA.format(new Date(`${iso}T00:00:00Z`));
