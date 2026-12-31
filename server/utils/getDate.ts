// A calendar filter must keep the same day in every server time zone.
export const getDate = (value: string) => value.replaceAll('-', '')
